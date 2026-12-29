class Terms:
    def may_start(self, wanted, available):
        raise NotImplementedError

    def rest_waits(self):
        raise NotImplementedError


class Tape:
    def trade(self, buy_id, sell_id, price, quantity):
        raise NotImplementedError


class Stay(Terms):
    def may_start(self, wanted, available):
        return False  # TODO

    def rest_waits(self):
        return False


class NowOnly(Terms):
    def may_start(self, wanted, available):
        return False

    def rest_waits(self):
        return False


class AllNow(Terms):
    def may_start(self, wanted, available):
        return False

    def rest_waits(self):
        return False


class OrderBook:
    def __init__(self, tape):
        pass

    def buy(self, id, price, quantity, terms):
        return 0

    def sell(self, id, price, quantity, terms):
        return 0

    def left(self, id):
        return 0

    def cancel(self, id):
        return 0

    def change(self, id, quantity):
        return False

    def bids(self):
        return []

    def asks(self):
        return []


# ---- The program around your classes. ----
class AtLeast(Terms):
    def __init__(self, least):
        self.least = least

    def may_start(self, wanted, available):
        return available >= min(self.least, wanted)

    def rest_waits(self):
        return True


class Paper(Tape):
    def __init__(self):
        self.lines = []

    def trade(self, buy_id, sell_id, price, quantity):
        self.lines.append(f"{buy_id}:{sell_id}:{price}:{quantity}")


def main():
    papers = [Paper(), Paper()]
    books = [OrderBook(p) for p in papers]
    k, out = 0, []
    for _ in range(int(input())):
        name, *a = input().split()
        book = books[k]
        if name == "share":
            k = int(a[0]) - 1
        elif name in ("buy", "sell"):
            terms = AtLeast(int(a[4])) if a[3] == "least" else {"stay": Stay, "now": NowOnly, "all": AllNow}[a[3]]()
            out.append((book.buy if name == "buy" else book.sell)(a[0], int(a[1]), int(a[2]), terms))
        elif name == "left":
            out.append(book.left(a[0]))
        elif name == "cancel":
            out.append(book.cancel(a[0]))
        elif name == "change":
            out.append("yes" if book.change(a[0], int(a[1])) else "no")
        elif name == "tape":
            out.append(" ".join(papers[k].lines) or "-")
            papers[k].lines = []
        else:
            out.append(" ".join(book.bids() if name == "bids" else book.asks()) or "-")
    print("\n".join(map(str, out)))


main()
