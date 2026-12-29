class Weighed:
    def name(self):
        raise NotImplementedError

    def grams(self):
        raise NotImplementedError


class Parcel(Weighed):
    def __init__(self, name, grams):
        self._name, self._grams = name, grams

    def name(self):
        return self._name

    def grams(self):
        return self._grams


class Sack(Weighed):
    def __init__(self, name, kilos):
        self._name, self._kilos = name, kilos

    def name(self):
        return self._name

    def grams(self):
        return self._kilos * 1000


class Crate(Weighed):
    def __init__(self, name, bottles, each):
        self._name, self._bottles, self._each = name, bottles, each

    def name(self):
        return self._name

    def grams(self):
        return self._bottles * self._each + 500


class Shelf:
    def __init__(self):
        self._items = []

    def add(self, item):
        self._items.append(item)

    def names(self):
        self._items.sort(key=lambda item: item.grams())
        return [item.name() for item in self._items]

    def heaviest(self):
        if not self._items:
            return ""
        return max(self._items, key=lambda item: item.grams()).name()


# ---- The program around your classes. ----
class Bucket(Weighed):
    def __init__(self, name):
        self._name, self.water = name, 0

    def name(self):
        return self._name

    def grams(self):
        return 500 + self.water


def main():
    kinds = {"parcel": Parcel, "sack": Sack, "crate": Crate}
    shelf, buckets = Shelf(), {}
    for _ in range(int(input())):
        word, *rest = input().split()
        if word == "new":
            shelf = Shelf()
        elif word in kinds:
            shelf.add(kinds[word](rest[0], *map(int, rest[1:])))
        elif word == "bucket":
            buckets[rest[0]] = Bucket(rest[0])
            shelf.add(buckets[rest[0]])
        elif word == "pour":
            buckets[rest[0]].water += int(rest[1])
        elif word == "names":
            print(" ".join(shelf.names()) or "-")
        else:
            print(shelf.heaviest() or "-")


main()
