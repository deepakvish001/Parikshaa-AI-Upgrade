class Sender:
    def send(self, to, text):
        raise NotImplementedError


class OrderNotifier:
    def __init__(self, sender):
        pass  # TODO

    def follow(self, order, person):
        return False

    def change(self, order, status):
        return 0

    def retry(self):
        return 0

    def waiting(self):
        return 0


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
