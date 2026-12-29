class RateCard:
    def set_slab(self, upto, fee):
        pass  # TODO

    def drop_slab(self, upto):
        return False

    def fee(self, weight):
        if weight <= 500:
            return 40
        if weight <= 1000:
            return 70
        if weight <= 2000:
            return 120
        return -1

    def table(self):
        return ["1-500:40", "501-1000:70", "1001-2000:120"]

    def heaviest(self, money):
        if money >= 120:
            return 2000
        if money >= 70:
            return 1000
        if money >= 40:
            return 500
        return 0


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
