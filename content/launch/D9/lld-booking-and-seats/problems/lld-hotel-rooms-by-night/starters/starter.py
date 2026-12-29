class Tariff:
    def night_price(self, base, day):
        raise NotImplementedError


class Hotel:
    def __init__(self, tariff):
        pass  # TODO

    def add_type(self, type, rooms, base):
        return False

    def set_tariff(self, tariff):
        pass

    def free(self, type, arrive, leave):
        return 0

    def book(self, type, arrive, leave):
        return 0

    def change(self, number, arrive, leave):
        return False

    def cancel(self, number):
        return False

    def prices(self, number):
        return []


# ---- The program around your classes. ----
class Plain(Tariff):
    def night_price(self, base, day):
        return base


class Season(Tariff):
    def __init__(self, first, last, percent):
        self.first, self.last, self.percent = first, last, percent

    def night_price(self, base, day):
        return base + (base * self.percent // 100 if self.first <= day <= self.last else 0)


def main():
    hotel = Hotel(Plain())
    for _ in range(int(input())):
        name, *rest = input().split()
        a = [int(x) if x.isdigit() else x for x in rest]
        if name == "plain":
            hotel.set_tariff(Plain())
        elif name == "season":
            hotel.set_tariff(Season(*a))
        elif name == "type":
            print("yes" if hotel.add_type(rest[0], a[1], a[2]) else "no")
        elif name == "free":
            print(hotel.free(rest[0], a[1], a[2]))
        elif name == "book":
            print(hotel.book(rest[0], a[1], a[2]))
        elif name == "change":
            print("yes" if hotel.change(*a) else "no")
        elif name == "cancel":
            print("yes" if hotel.cancel(*a) else "no")
        else:
            prices = hotel.prices(*a)
            print(" ".join(map(str, prices)) or "-")
            prices.clear()


main()
