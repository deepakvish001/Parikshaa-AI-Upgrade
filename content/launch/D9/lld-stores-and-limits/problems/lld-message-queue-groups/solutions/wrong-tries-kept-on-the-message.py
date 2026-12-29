class Message:
    def __init__(self, id, text):
        self.id, self.text = id, text


class RetryRule:
    def wait_after(self, tries):
        raise NotImplementedError


class DeadBox:
    def take(self, topic, group, message):
        raise NotImplementedError


class Entry:
    def __init__(self, message):
        self.message = message
        self.tries, self.ready_at = 0, 0


class Line:
    """What one group still has to do in one topic."""

    def __init__(self):
        self.waiting, self.out = {}, {}

    def add(self, message):
        self.waiting[message.id] = Entry(message)

    def next(self, now):
        ready = [id for id, entry in self.waiting.items() if entry.ready_at <= now]
        if not ready:
            return None
        entry = self.waiting.pop(min(ready))
        entry.message.tries = getattr(entry.message, "tries", 0) + 1
        entry.tries = entry.message.tries
        self.out[entry.message.id] = entry
        return entry.message

    def take_back(self, id):
        return self.out.pop(id, None)

    def wait_until(self, entry, time):
        entry.ready_at = time
        self.waiting[entry.message.id] = entry

    def size(self):
        return len(self.waiting) + len(self.out)


class Broker:
    def __init__(self, max_tries, retry_rule, dead_box):
        self._max_tries, self._retry, self._dead = max_tries, retry_rule, dead_box
        self._topics = {}
        self._last_id = 0

    def _line(self, topic, group):
        return self._topics.get(topic, {}).get(group) or Line()

    def subscribe(self, topic, group):
        lines = self._topics.setdefault(topic, {})
        if group in lines:
            return False
        lines[group] = Line()
        return True

    def publish(self, topic, text):
        self._last_id += 1
        message = Message(self._last_id, text)
        for line in self._topics.get(topic, {}).values():
            line.add(message)
        return message.id

    def poll(self, topic, group, now):
        return self._line(topic, group).next(now)

    def ack(self, topic, group, id):
        return self._line(topic, group).take_back(id) is not None

    def fail(self, topic, group, id, now):
        line = self._line(topic, group)
        entry = line.take_back(id)
        if entry is None:
            return False
        if entry.tries >= self._max_tries:
            self._dead.take(topic, group, entry.message)
        else:
            line.wait_until(entry, now + self._retry.wait_after(entry.tries))
        return True

    def pending(self, topic, group):
        return self._line(topic, group).size()


# ---- The program around your class. ----
class SameWait(RetryRule):
    def __init__(self, seconds):
        self.seconds = seconds

    def wait_after(self, tries):
        return self.seconds


class DoubleWait(SameWait):
    def wait_after(self, tries):
        return self.seconds * 2 ** (tries - 1)


class PrintingBox(DeadBox):
    def take(self, topic, group, message):
        print("dead", topic, group, message.id, message.text)


def main():
    broker = None
    for _ in range(int(input())):
        name, *a = input().split()
        if name == "new":
            rule = SameWait if a[1] == "same" else DoubleWait
            broker = Broker(int(a[0]), rule(int(a[2])), PrintingBox())
        elif name == "pub":
            print(broker.publish(a[0], a[1]))
        elif name == "poll":
            message = broker.poll(a[0], a[1], int(a[2]))
            print(f"{message.id} {message.text}" if message else "-")
        elif name == "pending":
            print(broker.pending(a[0], a[1]))
        else:
            call = {"sub": broker.subscribe, "ack": broker.ack, "fail": broker.fail}[name]
            print("yes" if call(a[0], a[1], *map(int, a[2:])) else "no")


main()
