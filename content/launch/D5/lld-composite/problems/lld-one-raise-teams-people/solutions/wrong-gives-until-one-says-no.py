class Unit:
    def cost(self):
        raise NotImplementedError

    def raise_cost(self, percent):
        raise NotImplementedError

    def can_raise(self, percent):
        raise NotImplementedError

    def give_raise(self, percent):
        raise NotImplementedError


class Person(Unit):
    def __init__(self, pay, most):
        self._pay, self._most = pay, most

    def cost(self):
        return self._pay

    def raise_cost(self, percent):
        return self._pay * percent // 100

    def can_raise(self, percent):
        return self._pay + self.raise_cost(percent) <= self._most

    def give_raise(self, percent):
        if not self.can_raise(percent):
            return False
        self._pay += self.raise_cost(percent)
        return True


class Team(Unit):
    def __init__(self, budget):
        self._budget = budget
        self._units = []

    def add(self, unit):
        if self.cost() + unit.cost() > self._budget:
            return False
        self._units.append(unit)
        return True

    def cost(self):
        return sum(u.cost() for u in self._units)

    def raise_cost(self, percent):
        return sum(u.raise_cost(percent) for u in self._units)

    def can_raise(self, percent):
        if not self._units:
            return True
        fits = self.cost() + self.raise_cost(percent) <= self._budget
        return fits and all(u.can_raise(percent) for u in self._units)

    def give_raise(self, percent):
        if self.cost() + self.raise_cost(percent) > self._budget:
            return False
        for u in self._units:
            if not u.give_raise(percent):
                return False
        return True


# ---- The program around your classes. ----
class Agency(Unit):
    def __init__(self, hands, rate):
        self.hands, self.rate = hands, rate

    def cost(self):
        return self.hands * self.rate

    def raise_cost(self, percent):
        return self.hands * (self.rate * percent // 100)

    def can_raise(self, percent):
        return percent <= 10 and self.rate + self.rate * percent // 100 <= 5000

    def give_raise(self, percent):
        if not self.can_raise(percent):
            return False
        self.rate += self.rate * percent // 100
        return True


def main():
    units = {}
    for _ in range(int(input())):
        name, key, *rest = input().split()
        if name == "person":
            units[key] = Person(int(rest[0]), int(rest[1]))
        elif name == "team":
            units[key] = Team(int(rest[0]))
        elif name == "agency":
            units[key] = Agency(int(rest[0]), int(rest[1]))
        elif name == "cost":
            print(units[key].cost())
        elif name == "more":
            print(units[key].raise_cost(int(rest[0])))
        elif name == "add":
            print("yes" if units[rest[0]].add(units[key]) else "no")
        elif name == "can":
            print("yes" if units[key].can_raise(int(rest[0])) else "no")
        else:
            print("yes" if units[key].give_raise(int(rest[0])) else "no")


main()
