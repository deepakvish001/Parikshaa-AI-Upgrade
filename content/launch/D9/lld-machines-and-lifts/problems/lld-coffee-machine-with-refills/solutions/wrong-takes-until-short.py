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
        self._name = name
        self._needs = dict(needs)

    def name(self):
        return self._name

    def needs(self):
        return dict(self._needs)


class WithExtra(Drink):
    def __init__(self, drink, ingredient, amount):
        self._drink = drink
        self._ingredient, self._amount = ingredient, amount

    def name(self):
        return f"{self._drink.name()}-{self._ingredient}"

    def needs(self):
        needs = self._drink.needs()
        needs[self._ingredient] = needs.get(self._ingredient, 0) + self._amount
        return needs


class CoffeeMachine:
    def __init__(self, capacity, low_level, watcher):
        self._capacity, self._low_level = capacity, low_level
        self._watcher = watcher
        self._menu = {}
        self._tanks = {}

    def add_drink(self, drink):
        self._menu[drink.name()] = drink

    def menu(self):
        return list(self._menu)

    def refill(self, ingredient, amount):
        fits = min(amount, self._capacity - self.left(ingredient))
        self._tanks[ingredient] = self.left(ingredient) + fits
        return fits

    def left(self, ingredient):
        return self._tanks.get(ingredient, 0)

    def missing(self, name):
        if name not in self._menu:
            return []
        needs = self._menu[name].needs()
        return sorted(i for i in needs if self.left(i) < needs[i])

    def cups(self, name):
        if name not in self._menu:
            return 0
        return min(self.left(i) // n for i, n in self._menu[name].needs().items())

    def make(self, name):
        if name not in self._menu:
            return "unknown"
        needs = self._menu[name].needs()
        for ingredient, amount in needs.items():
            if self.left(ingredient) < amount:
                return "short"
            self._tanks[ingredient] -= amount
        for ingredient in sorted(needs):
            left = self.left(ingredient)
            if left < self._low_level <= left + needs[ingredient]:
                self._watcher.low(ingredient, left)
        return "ok"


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
