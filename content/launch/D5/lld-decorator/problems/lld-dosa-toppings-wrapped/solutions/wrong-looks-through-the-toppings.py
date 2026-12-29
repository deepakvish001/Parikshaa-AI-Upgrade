class Dish:
    def price(self):
        raise NotImplementedError

    def label(self):
        raise NotImplementedError


class Dosa(Dish):
    def __init__(self, kind, cost):
        self._kind, self._cost = kind, cost

    def price(self):
        return self._cost

    def label(self):
        return self._kind


class Topping(Dish):
    def __init__(self, inside, word, cost):
        self._inside, self._word, self._cost = inside, word, cost

    def price(self):
        return self._inside.price() + self._cost

    def label(self):
        return self._inside.label() + "+" + self._word


class Family(Dish):
    def __init__(self, inside):
        self._inside = inside

    def price(self):
        dish, extra = self._inside, 0
        while isinstance(dish, Topping):
            extra += dish._cost
            dish = dish._inside
        return 2 * dish.price() + extra

    def label(self):
        return "family(" + self._inside.label() + ")"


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
