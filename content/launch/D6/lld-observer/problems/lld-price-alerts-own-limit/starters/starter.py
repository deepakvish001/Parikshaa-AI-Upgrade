class PriceWatcher:
    def price_changed(self, item, price):
        raise NotImplementedError


class Outbox:
    def send(self, name, item, price):
        raise NotImplementedError


class LimitAlert(PriceWatcher):
    def __init__(self, name, limit, outbox):
        pass  # TODO

    def price_changed(self, item, price):
        pass


class PriceBoard:
    def watch(self, item, watcher):
        return False

    def unwatch(self, item, watcher):
        return False

    def set_price(self, item, price):
        return False


# ---- The program around your classes. ----
class Notes(Outbox):
    def __init__(self):
        self.sent = []

    def send(self, name, item, price):
        self.sent.append(f"{name}:{item}:{price}")


class Echo(PriceWatcher):
    def __init__(self, name, outbox):
        self.name, self.outbox = name, outbox

    def price_changed(self, item, price):
        self.outbox.send(self.name, item, price)


def main():
    board, notes, people = PriceBoard(), Notes(), {}
    for _ in range(int(input())):
        command, *a = input().split()
        if command == "limit":
            people[a[0]] = LimitAlert(a[0], int(a[1]), notes)
        elif command == "echo":
            people[a[0]] = Echo(a[0], notes)
        elif command == "watch":
            print("yes" if board.watch(a[1], people[a[0]]) else "no")
        elif command == "unwatch":
            print("yes" if board.unwatch(a[1], people[a[0]]) else "no")
        else:
            notes.sent.clear()
            words = [] if board.set_price(a[0], int(a[1])) else ["same"]
            print(" ".join(words + notes.sent) or "-")


main()
