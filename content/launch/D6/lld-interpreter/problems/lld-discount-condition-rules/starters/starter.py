class Order:
    def __init__(self):
        self.amounts = {}
        self.marks = set()

    def amount(self, name):
        return self.amounts.get(name, 0)

    def has(self, mark):
        return mark in self.marks


class Condition:
    def holds(self, order):
        raise NotImplementedError


class Above(Condition):
    def __init__(self, name, limit):
        pass  # TODO

    def holds(self, order):
        return False


class Below(Condition):
    def __init__(self, name, limit):
        pass

    def holds(self, order):
        return False


class Marked(Condition):
    def __init__(self, mark):
        pass

    def holds(self, order):
        return False


class Both(Condition):
    def __init__(self, first, second):
        pass

    def holds(self, order):
        return False


class ConditionReader:
    def read(self, text):
        return Marked(text)


# ---- The program around your classes. ----
class Every(Condition):
    asked = 0

    def __init__(self, step):
        self.step = step

    def holds(self, order):
        Every.asked += 1
        return order.amount("total") % self.step == 0


def main():
    order, rules = Order(), {}
    for _ in range(int(input())):
        name, _, rest = input().partition(" ")
        a = rest.split()
        if name == "rule":
            rules[a[0]] = ConditionReader().read(rest.split(" ", 1)[1])
        elif name == "every":
            rules[a[0]] = Every(int(a[1]))
        elif name == "both":
            rules[a[0]] = Both(rules[a[1]], rules[a[2]])
        elif name == "set":
            order.amounts[a[0]] = int(a[1])
        elif name == "mark":
            order.marks.add(a[0])
        elif name == "unmark":
            order.marks.discard(a[0])
        elif name == "new":
            order = Order()
        elif name == "check":
            print("yes" if rules[a[0]].holds(order) else "no")
        else:
            print(Every.asked)


main()
