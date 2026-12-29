class Piece:
    def label(self):
        raise NotImplementedError

    def price(self):
        raise NotImplementedError


class Collection:
    def make_chair(self):
        raise NotImplementedError

    def make_table(self):
        raise NotImplementedError

    def make_sofa(self):
        raise NotImplementedError


class PricedPiece(Piece):
    def __init__(self, label, price):
        self._label, self._price = label, price

    def label(self):
        return self._label

    def price(self):
        return self._price


class WoodCollection(Collection):
    def __init__(self, polish):
        self._polish = polish

    def make_chair(self):
        return PricedPiece("wood-chair", 900 + self._polish)

    def make_table(self):
        return PricedPiece("wood-table", 2500 + self._polish)

    def make_sofa(self):
        return PricedPiece("wood-sofa", 7000 + self._polish)


class SteelCollection(Collection):
    def __init__(self, percent):
        self._percent = percent

    def _piece(self, label, price):
        return PricedPiece(label, price * (100 - self._percent) // 100)

    def make_chair(self):
        return self._piece("steel-chair", 700)

    def make_table(self):
        return self._piece("steel-table", 1800)

    def make_sofa(self):
        return self._piece("steel-sofa", 5200)


class Seller:
    def __init__(self, collection):
        self._collection = collection
        self._kinds, self._pieces = [], []
        self._closed = []

    @staticmethod
    def _make(collection, kind):
        if kind == "chair":
            return collection.make_chair()
        if kind == "table":
            return collection.make_table()
        if kind == "sofa":
            return collection.make_sofa()
        return None

    def want(self, kind):
        piece = self._make(self._collection, kind)
        if piece is None:
            return False
        self._kinds.append(kind)
        self._pieces.append(piece)
        return True

    def change_to(self, collection):
        if not isinstance(collection, (WoodCollection, SteelCollection)):
            return False
        fresh = []
        for kind in self._kinds:
            piece = self._make(collection, kind)
            if piece is None:
                return False
            fresh.append(piece)
        self._collection, self._pieces = collection, fresh
        return True

    def order(self):
        return [piece.label() for piece in self._pieces]

    def total(self):
        return sum(piece.price() for piece in self._pieces)

    def close(self):
        total = self.total()
        if self._pieces:
            self._closed.append(self.order())
        self._kinds, self._pieces = [], []
        return total

    def closed(self, k):
        return list(self._closed[k - 1]) if k <= len(self._closed) else []


# ---- The program around your classes. ----
class OwnPiece(Piece):
    def __init__(self, label, price):
        self.text, self.cost = label, price

    def label(self):
        return self.text

    def price(self):
        return self.cost


class OwnCollection(Collection):
    def __init__(self, word, price, missing):
        self.word, self.price, self.missing, self.made = word, price, missing, 0

    def make(self, kind):
        if kind == self.missing:
            return None
        self.made += 1
        return OwnPiece(f"{self.word}-{kind}-{self.made}", self.price)

    def make_chair(self):
        return self.make("chair")

    def make_table(self):
        return self.make("table")

    def make_sofa(self):
        return self.make("sofa")


def show(labels):
    print(" ".join(labels) or "-")
    labels.append("mine")


def main():
    seller = Seller(WoodCollection(0))
    for _ in range(int(input())):
        name, *a = input().split()
        if name == "wood":
            print("yes" if seller.change_to(WoodCollection(int(a[0]))) else "no")
        elif name == "steel":
            print("yes" if seller.change_to(SteelCollection(int(a[0]))) else "no")
        elif name == "own":
            print("yes" if seller.change_to(OwnCollection(a[0], int(a[1]), a[2])) else "no")
        elif name == "want":
            print("yes" if seller.want(a[0]) else "no")
        elif name == "order":
            show(seller.order())
        elif name == "closed":
            show(seller.closed(int(a[0])))
        else:
            print(seller.total() if name == "total" else seller.close())


main()
