class Message:
    def __init__(self, id, text):
        self.id, self.text = id, text


class RetryRule:
    def wait_after(self, tries):
        raise NotImplementedError


class DeadBox:
    def take(self, topic, group, message):
        raise NotImplementedError


class Broker:
    def __init__(self, max_tries, retry_rule, dead_box):
        pass  # TODO

    def subscribe(self, topic, group):
        return False

    def publish(self, topic, text):
        return 0

    def poll(self, topic, group, now):
        return None

    def ack(self, topic, group, id):
        return False

    def fail(self, topic, group, id, now):
        return False

    def pending(self, topic, group):
        return 0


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
