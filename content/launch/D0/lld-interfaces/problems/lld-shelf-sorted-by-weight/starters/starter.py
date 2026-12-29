class Weighed:
    def name(self):
        raise NotImplementedError

    def grams(self):
        raise NotImplementedError


class Parcel(Weighed):
    def __init__(self, name, grams):
        pass  # TODO

    def name(self):
        return ""

    def grams(self):
        return 0


class Sack(Weighed):
    def __init__(self, name, kilos):
        pass

    def name(self):
        return ""

    def grams(self):
        return 0


class Crate(Weighed):
    def __init__(self, name, bottles, each):
        pass

    def name(self):
        return ""

    def grams(self):
        return 0


class Shelf:
    def add(self, item):
        pass

    def names(self):
        return []

    def heaviest(self):
        return ""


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
