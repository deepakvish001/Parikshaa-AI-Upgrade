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


class WoodCollection(Collection):
    def __init__(self, polish):
        pass  # TODO: also write the class of the pieces

    def make_chair(self):
        return None

    def make_table(self):
        return None

    def make_sofa(self):
        return None


class SteelCollection(Collection):
    def __init__(self, percent):
        pass

    def make_chair(self):
        return None

    def make_table(self):
        return None

    def make_sofa(self):
        return None


class Seller:
    def __init__(self, collection):
        pass

    def want(self, kind):
        return False

    def change_to(self, collection):
        return False

    def order(self):
        return []

    def total(self):
        return 0

    def close(self):
        return 0

    def closed(self, k):
        return []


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
