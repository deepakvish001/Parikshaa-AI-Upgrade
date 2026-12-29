class BookingDesk:
    def __init__(self, places, till):
        self._free = places
        self._till = till
        self._done = {}  # key -> (person, count, receipt)

    def left(self):
        return self._free

    def book(self, key, person, count):
        if key in self._done:
            who, many, receipt = self._done[key]
            return receipt if (who, many) == (person, count) else -1
        if count > self._free:
            return 0
        receipt = self._till.charge(person, count)
        if receipt:
            self._free -= count
            self._done[key] = (person, count, receipt)
        return receipt


class CashTill:
    def __init__(self):
        self.refused = set()
        self.receipts = 0

    def charge(self, person, count):
        if person in self.refused:
            return 0
        self.receipts += 1
        return self.receipts


def main():
    till = CashTill()
    desk = BookingDesk(10, till)
    rounds = 0
    for _ in range(int(input())):
        name, *a = input().split()
        if name == "desk":
            desk = BookingDesk(int(a[0]), till)
        elif name == "refuse":
            till.refused.add(a[0])
        elif name == "accept":
            till.refused.discard(a[0])
        elif name == "left":
            print(desk.left())
        elif name == "book":
            print(desk.book(a[0], a[1], int(a[2])))
        elif name == "again":
            before = till.receipts
            got = {desk.book(a[0], a[1], int(a[2])) for _ in range(int(a[3]))}
            print("answers", *sorted(got), "receipts", till.receipts - before)
        else:
            rounds += 1
            n = int(a[1])
            ok = sum(desk.book(f"guest-{rounds}-{i}", f"guest-{i}", int(a[0])) > 0 for i in range(n))
            print("ok", ok, "refused", n - ok, "paying", ok)


main()
