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


class SimpleLamp(Lamp):
    def __init__(self, name, price):
        self._name, self._price = name, price

    def name(self):
        return self._name

    def price(self):
        return self._price


class Greeting(Card):
    def __init__(self, words, name):
        self._text = f"{words}-{name}"

    def text(self):
        return self._text


class Laddu(Sweet):
    def __init__(self, pieces):
        self._pieces = pieces

    def add(self, pieces):
        self._pieces += pieces

    def box(self):
        return f"laddu-{self._pieces}"

    def price(self):
        return 12 * (self._pieces - self._pieces // 10)


class MysorePak(Sweet):
    def __init__(self, pieces):
        self._pieces = pieces

    def add(self, pieces):
        self._pieces += pieces

    def box(self):
        return f"mysore-pak-{self._pieces}"

    def price(self):
        return 50 * ((self._pieces + 3) // 4)


class NorthKits(KitFactory):
    def make_lamp(self):
        return SimpleLamp("diya", 30)

    def make_sweet(self, pieces):
        return Laddu(pieces)

    def make_card(self, name):
        return Greeting("shubh-diwali", name)


class SouthKits(KitFactory):
    def make_lamp(self):
        return SimpleLamp("vilakku", 80)

    def make_sweet(self, pieces):
        return MysorePak(pieces)

    def make_card(self, name):
        return Greeting("iniya-deepavali", name)


class Kit:
    def __init__(self, factory, name, pieces):
        self.lamp = factory.make_lamp()
        self.sweet = factory.make_sweet(pieces)
        self.card = factory.make_card(name)


class KitShop:
    def __init__(self):
        self._factories = {}
        self._kits = {}

    def add_region(self, region, factory):
        self._factories[region] = factory

    def pack(self, region, name, pieces):
        factory = self._factories.get(region)
        if factory is None:
            return 0
        number = len(self._kits) + 1
        self._kits[number] = Kit(factory, name, pieces)
        self._kits[number].region = region
        return number

    def add_sweets(self, number, pieces):
        if number not in self._kits:
            return False
        self._kits[number].sweet.add(pieces)
        return True

    def price(self, number):
        kit = self._kits.get(number)
        return self._factories[kit.region].make_lamp().price() + kit.sweet.price() if kit else -1

    def open(self, number):
        kit = self._kits.get(number)
        return [kit.lamp.name(), kit.sweet.box(), kit.card.text()] if kit else []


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
