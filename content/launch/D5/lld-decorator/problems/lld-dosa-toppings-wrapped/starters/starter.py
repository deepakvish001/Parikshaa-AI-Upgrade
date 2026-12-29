class Dish:
    def price(self):
        raise NotImplementedError

    def label(self):
        raise NotImplementedError


class Dosa(Dish):
    def __init__(self, kind, cost):
        pass  # TODO

    def price(self):
        return 0

    def label(self):
        return ""


class Topping(Dish):
    def __init__(self, inside, word, cost):
        pass

    def price(self):
        return 0

    def label(self):
        return ""


class Family(Dish):
    def __init__(self, inside):
        pass

    def price(self):
        return 0

    def label(self):
        return ""


# ---- The program around your classes. ----
class Special(Dish):
    board = 50

    def price(self):
        return Special.board

    def label(self):
        return "special"


def main():
    dishes = {}
    for _ in range(int(input())):
        name, *a = input().split()
        if name == "dosa":
            dishes[a[0]] = Dosa(a[1], int(a[2]))
        elif name == "special":
            dishes[a[0]] = Special()
        elif name == "board":
            Special.board = int(a[0])
        elif name == "top":
            dishes[a[0]] = Topping(dishes[a[1]], a[2], int(a[3]))
        elif name == "family":
            dishes[a[0]] = Family(dishes[a[1]])
        else:
            dish = dishes[a[0]]
            print(dish.price() if name == "price" else dish.label())


main()
