class Sender:
    def send(self, user, texts):
        raise NotImplementedError


class Rule:
    def release_at(self, now):
        raise NotImplementedError


class QuietHours(Rule):
    def __init__(self, frm, to):
        self._from = frm
        self._length = (to - frm) % 1440

    def release_at(self, now):
        into = (now - self._from) % 1440
        return now + self._length - into if into < self._length else now


class DailyDigest(Rule):
    def __init__(self, at):
        self._at = at

    def release_at(self, now):
        return now + (self._at - now) % 1440


class Person:
    def __init__(self):
        self.topics = set()
        self.rules = []
        self.waiting = []  # (release minute, text)

    def release(self, now):
        minute = now
        for rule in self.rules:
            if isinstance(rule, (QuietHours, DailyDigest)):
                minute = rule.release_at(minute)
        return minute


class Notifier:
    def __init__(self, sender):
        self._sender = sender
        self._people = {}

    def _person(self, user):
        return self._people.setdefault(user, Person())

    def follow(self, user, topic):
        topics = self._person(user).topics
        if topic in topics:
            return False
        topics.add(topic)
        return True

    def unfollow(self, user, topic):
        if user not in self._people or topic not in self._people[user].topics:
            return False
        self._people[user].topics.remove(topic)
        return True

    def add_rule(self, user, rule):
        self._person(user).rules.append(rule)

    def publish(self, now, topic, text, urgent):
        for person in self._people.values():
            if topic in person.topics:
                person.waiting.append((now if urgent else person.release(now), text))
        self.tick(now)

    def tick(self, now):
        for user, person in self._people.items():
            ready = [text for minute, text in person.waiting if minute <= now]
            if ready:
                person.waiting = [(minute, text) for minute, text in person.waiting if minute > now]
                self._sender.send(user, ready)

    def waiting(self, user):
        return len(self._people[user].waiting) if user in self._people else 0


# ---- The program around your classes. ----
class EverySlot(Rule):
    def __init__(self, step):
        self.step = step

    def release_at(self, now):
        return (now + self.step - 1) // self.step * self.step


class Record(Sender):
    def __init__(self):
        self.calls = []

    def send(self, user, texts):
        self.calls.append(user + ":" + ",".join(texts))


def main():
    record = Record()
    notifier = Notifier(record)
    for _ in range(int(input())):
        name, *a = input().split()
        if name in ("follow", "unfollow"):
            print("yes" if getattr(notifier, name)(a[0], a[1]) else "no")
        elif name == "quiet":
            notifier.add_rule(a[0], QuietHours(int(a[1]), int(a[2])))
        elif name == "digest":
            notifier.add_rule(a[0], DailyDigest(int(a[1])))
        elif name == "every":
            notifier.add_rule(a[0], EverySlot(int(a[1])))
        elif name == "waiting":
            print(notifier.waiting(a[0]))
        else:
            if name == "tick":
                notifier.tick(int(a[0]))
            else:
                notifier.publish(int(a[0]), a[1], a[2], name == "urgent")
            print(" ".join(record.calls) or "-")
            record.calls.clear()


main()
