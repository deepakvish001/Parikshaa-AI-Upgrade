class Lamp:
    def name(self):
        raise NotImplementedError

    def price(self):
        raise NotImplementedError


class Sweet:
    def add(self, pieces):
        raise NotImplementedError

    def box(self):
        raise NotImplementedError

    def price(self):
        raise NotImplementedError


class Card:
    def text(self):
        raise NotImplementedError


class KitFactory:
    def make_lamp(self):
        raise NotImplementedError

    def make_sweet(self, pieces):
        raise NotImplementedError

    def make_card(self, name):
        raise NotImplementedError


class NorthKits(KitFactory):
    def make_lamp(self):
        return None  # TODO: also write the lamps, sweets and cards

    def make_sweet(self, pieces):
        return None

    def make_card(self, name):
        return None


class SouthKits(KitFactory):
    def make_lamp(self):
        return None

    def make_sweet(self, pieces):
        return None

    def make_card(self, name):
        return None


class KitShop:
    def add_region(self, region, factory):
        pass

    def pack(self, region, name, pieces):
        return 0

    def add_sweets(self, number, pieces):
        return False

    def price(self, number):
        return 0

    def open(self, number):
        return []


# ---- The program around your classes. ----
class OwnPart(Lamp, Sweet, Card):
    def __init__(self, words, rate, pieces):
        self.words, self.rate, self.pieces = words, rate, pieces

    def add(self, pieces):
        self.pieces += pieces

    def price(self):
        return self.rate * self.pieces

    def box(self):
        return f"{self.words}-{self.pieces}"

    def name(self):
        return self.words

    text = name


class OwnKits(KitFactory):
    def __init__(self, region, rate):
        self.region, self.rate = region, rate

    def make_lamp(self):
        return OwnPart(self.region + "-lamp", 25, 1)

    def make_sweet(self, pieces):
        return OwnPart(self.region + "-sweet", self.rate, pieces)

    def make_card(self, name):
        return OwnPart(f"{self.region}-{name}", 0, 0)


def main():
    shop = KitShop()
    for _ in range(int(input())):
        name, *a = input().split()
        if name == "north":
            shop.add_region(a[0], NorthKits())
        elif name == "south":
            shop.add_region(a[0], SouthKits())
        elif name == "own":
            shop.add_region(a[0], OwnKits(a[0], int(a[1])))
        elif name == "pack":
            print(shop.pack(a[0], a[1], int(a[2])))
        elif name == "more":
            print("yes" if shop.add_sweets(int(a[0]), int(a[1])) else "no")
        elif name == "price":
            print(shop.price(int(a[0])))
        else:
            print(" ".join(shop.open(int(a[0]))) or "-")


main()
