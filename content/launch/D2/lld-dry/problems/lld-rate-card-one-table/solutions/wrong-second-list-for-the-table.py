class RateCard:
    def __init__(self):
        self._fees = {500: 40, 1000: 70, 2000: 120}
        self._printed = dict(self._fees)

    def set_slab(self, upto, fee):
        self._fees[upto] = fee
        self._printed[upto] = fee

    def drop_slab(self, upto):
        return self._fees.pop(upto, None) is not None

    def fee(self, weight):
        for upto, fee in self._slabs():
            if weight <= upto:
                return fee
        return -1

    def table(self):
        slabs = sorted(self._printed.items())
        rows, low = [], 1
        for i, (upto, fee) in enumerate(slabs):
            if i + 1 < len(slabs) and slabs[i + 1][1] == fee:
                continue
            rows.append(f"{low}-{upto}:{fee}")
            low = upto + 1
        return rows

    def heaviest(self, money):
        return max((upto for upto, fee in self._slabs() if fee <= money), default=0)

    def _slabs(self):
        return sorted(self._fees.items())


# ---- The program around your classes. ----
def main():
    cards = {"main": RateCard()}
    card = cards["main"]
    for _ in range(int(input())):
        what, *a = input().split()
        if what == "card":
            if a[0] not in cards:
                cards[a[0]] = RateCard()
            card = cards[a[0]]
        elif what == "set":
            card.set_slab(int(a[0]), int(a[1]))
        elif what == "drop":
            print("yes" if card.drop_slab(int(a[0])) else "no")
        elif what == "fee":
            print(card.fee(int(a[0])))
        elif what == "heaviest":
            print(card.heaviest(int(a[0])))
        else:
            rows = card.table()
            print(" ".join(rows) or "-")
            rows.clear()


main()
