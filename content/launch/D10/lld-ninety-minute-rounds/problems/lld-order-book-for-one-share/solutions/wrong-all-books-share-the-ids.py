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
        return True

    def rest_waits(self):
        return True


class NowOnly(Terms):
    def may_start(self, wanted, available):
        return True

    def rest_waits(self):
        return False


class AllNow(Terms):
    def may_start(self, wanted, available):
        return available >= wanted

    def rest_waits(self):
        return False


class Order:
    def __init__(self, id, side, price, quantity):
        self.id, self.side, self.price = id, side, price
        self.left = quantity  # 0 as soon as it does not wait any more


class Side:
    """The waiting orders of one side, in the order in which they trade."""

    def __init__(self, direction):
        self._direction = direction  # 1: a low price is good, -1: a high one
        self._orders = []

    def _rank(self, price):
        return self._direction * price

    def add(self, order):
        i = 0
        while i < len(self._orders) and self._rank(self._orders[i].price) <= self._rank(order.price):
            i += 1
        self._orders.insert(i, order)

    def remove(self, order):
        self._orders.remove(order)

    def accepted(self, limit):
        return [o for o in self._orders if self._rank(o.price) <= self._rank(limit)]

    def levels(self):
        sums = {}
        for o in self._orders:
            sums[o.price] = sums.get(o.price, 0) + o.left
        return [f"{price}:{quantity}" for price, quantity in sums.items()]


class OrderBook:
    def __init__(self, tape):
        self._tape = tape
        self._buyers, self._sellers = Side(-1), Side(1)
        Order.known = getattr(Order, "known", {})
        self._orders = Order.known

    def buy(self, id, price, quantity, terms):
        return self._place(id, self._buyers, self._sellers, price, quantity, terms)

    def sell(self, id, price, quantity, terms):
        return self._place(id, self._sellers, self._buyers, price, quantity, terms)

    def _place(self, id, own, other, price, quantity, terms):
        if id in self._orders:
            return -1
        order = self._orders[id] = Order(id, own, price, quantity)
        accepted = other.accepted(price)
        if not terms.may_start(quantity, sum(o.left for o in accepted)):
            order.left = 0
            return 0
        for old in accepted:
            if order.left == 0:
                break
            self._trade(order, old)
        traded = quantity - order.left
        if order.left > 0 and terms.rest_waits():
            own.add(order)
        else:
            order.left = 0
        return traded

    def _trade(self, order, old):
        quantity = min(order.left, old.left)
        order.left -= quantity
        old.left -= quantity
        if old.left == 0:
            old.side.remove(old)
        buyer, seller = (order, old) if order.side is self._buyers else (old, order)
        self._tape.trade(buyer.id, seller.id, old.price, quantity)

    def left(self, id):
        return self._orders[id].left if id in self._orders else 0

    def cancel(self, id):
        left = self.left(id)
        if left > 0:
            order = self._orders[id]
            order.side.remove(order)
            order.left = 0
        return left

    def change(self, id, quantity):
        left = self.left(id)
        if left == 0:
            return False
        order = self._orders[id]
        order.left = quantity
        if quantity > left:
            order.side.remove(order)
            order.side.add(order)
        return True

    def bids(self):
        return self._buyers.levels()

    def asks(self):
        return self._sellers.levels()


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
