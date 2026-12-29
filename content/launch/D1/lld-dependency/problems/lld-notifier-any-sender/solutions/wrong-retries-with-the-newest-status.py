class Sender:
    def send(self, to, text):
        raise NotImplementedError


class OrderNotifier:
    def __init__(self, sender):
        self._sender = sender
        self._followers = {}
        self._status = {}
        self._waiting = []

    def follow(self, order, person):
        people = self._followers.setdefault(order, [])
        if person in people:
            return False
        people.append(person)
        return True

    def change(self, order, status):
        if self._status.get(order) == status:
            return 0
        self._status[order] = status
        text = f"{order} is {status}"
        return self._deliver([(person, text) for person in self._followers.get(order, [])])

    def retry(self):
        again = []
        for person, text in self._waiting:
            order = text.split(" ")[0]
            again.append((person, f"{order} is {self._status[order]}"))
        self._waiting = []
        return self._deliver(again)

    def waiting(self):
        return len(self._waiting)

    def _deliver(self, messages):
        delivered = 0
        for person, text in messages:
            if self._sender.send(person, text):
                delivered += 1
            else:
                self._waiting.append((person, text))
        return delivered


# ---- The program around your classes. ----
class FakeSender(Sender):
    def __init__(self):
        self.calls = []
        self.off = set()

    def send(self, to, text):
        self.calls.append(f"{to}: {text}")
        return to not in self.off


def main():
    fake = FakeSender()
    notifier = OrderNotifier(fake)
    for _ in range(int(input())):
        name, *a = input().split()
        if name == "off":
            fake.off.add(a[0])
        elif name == "on":
            fake.off.discard(a[0])
        elif name == "follow":
            print("yes" if notifier.follow(a[0], a[1]) else "no")
        elif name == "change":
            print(notifier.change(a[0], a[1]))
        elif name == "log":
            print(", ".join(fake.calls) or "-")
            fake.calls = []
        else:
            print(notifier.retry() if name == "retry" else notifier.waiting())


main()
