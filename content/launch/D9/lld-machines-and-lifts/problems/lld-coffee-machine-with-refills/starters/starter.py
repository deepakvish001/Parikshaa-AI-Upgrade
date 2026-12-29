class Drink:
    def name(self):
        raise NotImplementedError

    def needs(self):
        raise NotImplementedError


class Watcher:
    def low(self, ingredient, left):
        raise NotImplementedError


class BaseDrink(Drink):
    def __init__(self, name, needs):
        pass  # TODO

    def name(self):
        return ""

    def needs(self):
        return {}


class WithExtra(Drink):
    def __init__(self, drink, ingredient, amount):
        pass

    def name(self):
        return ""

    def needs(self):
        return {}


class CoffeeMachine:
    def __init__(self, capacity, low_level, watcher):
        pass

    def add_drink(self, drink):
        pass

    def menu(self):
        return []

    def refill(self, ingredient, amount):
        return 0

    def left(self, ingredient):
        return 0

    def missing(self, name):
        return []

    def cups(self, name):
        return 0

    def make(self, name):
        return ""


# ---- The program around your classes. ----
class DoubleDrink(Drink):
    def __init__(self, drink):
        self.drink = drink

    def name(self):
        return "double-" + self.drink.name()

    def needs(self):
        needs = self.drink.needs()
        for ingredient in needs:
            needs[ingredient] *= 2
        return needs


class Printer(Watcher):
    machine = None
    making = ""

    def low(self, ingredient, left):
        print("low", ingredient, left, "cups", self.machine.cups(self.making))


def main():
    recipe = {}
    for _ in range(int(input())):
        name, *a = input().split()
        if name == "new":
            drinks, printer = {}, Printer()
            machine = printer.machine = CoffeeMachine(int(a[0]), int(a[1]), printer)
        elif name in ("drink", "extra", "double"):
            if name == "drink":
                recipe.clear()
                for i in range(2, len(a), 2):
                    recipe[a[i]] = int(a[i + 1])
                drink, key = BaseDrink(a[0], recipe), a[0]
            elif name == "extra":
                drink, key = WithExtra(drinks[a[0]], a[1], int(a[2])), a[0] + "-" + a[1]
            else:
                drink, key = DoubleDrink(drinks[a[0]]), "double-" + a[0]
            drinks[key] = drink
            machine.add_drink(drink)
        elif name == "refill":
            print(machine.refill(a[0], int(a[1])))
        elif name == "left":
            print(machine.left(a[0]))
        elif name == "menu":
            print(" ".join(machine.menu()) or "-")
        elif name == "missing":
            print(" ".join(machine.missing(a[0])) or "-")
        elif name == "cups":
            print(machine.cups(a[0]))
        else:
            printer.making = a[0]
            print(machine.make(a[0]))


main()
