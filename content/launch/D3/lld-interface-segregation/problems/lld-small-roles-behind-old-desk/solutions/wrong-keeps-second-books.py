class OldDesk:
    """The old wide interface."""

    def stock_of(self, item):
        raise NotImplementedError

    def add_stock(self, item, n):
        raise NotImplementedError

    def sell(self, item, n):
        raise NotImplementedError

    def exchange(self, back, out, n):
        raise NotImplementedError

    def clear(self, item):
        raise NotImplementedError


class Counter:
    def count(self, item):
        raise NotImplementedError


class Receiver:
    def receive(self, item, n):
        raise NotImplementedError


class Issuer:
    def issue(self, item, n):
        raise NotImplementedError


class DeskAdapter(OldDesk):
    def __init__(self, counter, receiver, issuer):
        self._counter, self._receiver, self._issuer = counter, receiver, issuer

    def stock_of(self, item):
        self._books = getattr(self, "_books", {})
        return self._books.setdefault(item, self._counter.count(item))

    def add_stock(self, item, n):
        self.stock_of(item)
        if not self._receiver.receive(item, n):
            return -1
        self._books[item] += n
        return self._books[item]

    def sell(self, item, n):
        self.stock_of(item)
        if not self._issuer.issue(item, n):
            return -1
        self._books[item] -= n
        return self._books[item]

    def exchange(self, back, out, n):
        return self._issuer.issue(out, n) and self._receiver.receive(back, n)

    def clear(self, item):
        there = self.stock_of(item)
        if there > 0:
            self._issuer.issue(item, there)
        return there


class RefillClerk:
    def __init__(self, counter, receiver, least):
        self._counter, self._receiver, self._least = counter, receiver, least

    def refill(self, item):
        missing = self._least - self._counter.count(item)
        return missing if missing > 0 and self._receiver.receive(item, missing) else 0


# ---- The program around your classes. ----
class Shelf(Counter, Receiver, Issuer):
    def __init__(self, room):
        self.room, self.pieces = room, {}

    def count(self, item):
        return self.pieces.get(item, 0)

    def receive(self, item, n):
        if n > self.room:
            return False
        self.room -= n
        self.pieces[item] = self.count(item) + n
        return True

    def issue(self, item, n):
        if n > self.count(item):
            return False
        self.room += n
        self.pieces[item] -= n
        return True


class OnlyCounts(Counter):
    def __init__(self, shelf):
        self.shelf = shelf

    def count(self, item):
        return self.shelf.count(item)


class NotedReceiver(Receiver):
    def __init__(self, shelf, diary):
        self.shelf, self.diary = shelf, diary

    def receive(self, item, n):
        done = self.shelf.receive(item, n)
        if done:
            self.diary.append(f"in:{item}:{n}")
        return done


class NotedIssuer(Issuer):
    def __init__(self, shelf, diary):
        self.shelf, self.diary = shelf, diary

    def issue(self, item, n):
        done = self.shelf.issue(item, n)
        if done:
            self.diary.append(f"out:{item}:{n}")
        return done


def main():
    shelf = desk = clerk = None
    diary = []
    for _ in range(int(input())):
        what, a, *rest = (input() + " -").split()
        n = int(rest[-2]) if len(rest) > 1 else 0
        if what == "shelf":
            shelf, diary = Shelf(int(a)), []
            counter, receiver = OnlyCounts(shelf), NotedReceiver(shelf, diary)
            desk = DeskAdapter(counter, receiver, NotedIssuer(shelf, diary))
            clerk = RefillClerk(counter, receiver, n)
        elif what == "stockof":
            print(desk.stock_of(a))
        elif what == "add":
            print(desk.add_stock(a, n))
        elif what == "sell":
            print(desk.sell(a, n))
        elif what == "exchange":
            print("ok" if desk.exchange(a, rest[0], n) else "no")
        elif what == "clear":
            print(desk.clear(a))
        elif what == "count":
            print(shelf.count(a))
        elif what == "receive":
            print("ok" if shelf.receive(a, n) else "no")
        elif what == "issue":
            print("ok" if shelf.issue(a, n) else "no")
        elif what == "refill":
            print(clerk.refill(a))
        else:
            print(" ".join(diary) or "-")
            diary.clear()


main()
