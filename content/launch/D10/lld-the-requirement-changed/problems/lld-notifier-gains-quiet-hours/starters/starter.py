class Sender:
    def send(self, user, texts):
        raise NotImplementedError


class Rule:
    def release_at(self, now):
        raise NotImplementedError


class QuietHours(Rule):
    def __init__(self, frm, to):
        pass  # TODO: messages wait from minute frm to minute to

    def release_at(self, now):
        return now


class DailyDigest(Rule):
    def __init__(self, at):
        pass  # new: messages wait for minute at

    def release_at(self, now):
        return now


class Notifier:
    def __init__(self, sender):
        self.sender = sender
        self.topics = {}  # user -> the topics followed

    def follow(self, user, topic):
        if user not in self.topics:
            self.topics[user] = set()
        if topic in self.topics[user]:
            return False
        self.topics[user].add(topic)
        return True

    def unfollow(self, user, topic):
        if user not in self.topics or topic not in self.topics[user]:
            return False
        self.topics[user].remove(topic)
        return True

    def publish(self, now, topic, text, urgent):
        for user in self.topics:
            if topic in self.topics[user]:
                self.sender.send(user, [text])

    def add_rule(self, user, rule):
        pass  # new

    def tick(self, now):
        pass  # new

    def waiting(self, user):
        return 0  # new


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
