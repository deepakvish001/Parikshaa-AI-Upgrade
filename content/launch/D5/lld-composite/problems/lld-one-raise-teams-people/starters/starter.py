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
        pass  # TODO

    def cost(self):
        return 0

    def raise_cost(self, percent):
        return 0

    def can_raise(self, percent):
        return False

    def give_raise(self, percent):
        return False


class Team(Unit):
    def __init__(self, budget):
        pass

    def add(self, unit):
        return False

    def cost(self):
        return 0

    def raise_cost(self, percent):
        return 0

    def can_raise(self, percent):
        return False

    def give_raise(self, percent):
        return False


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
