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
        self.name, self.limit = name, limit

    def holds(self, order):
        return order.amount(self.name) > self.limit


class Below(Condition):
    def __init__(self, name, limit):
        self.name, self.limit = name, limit

    def holds(self, order):
        return order.amount(self.name) < self.limit


class Marked(Condition):
    def __init__(self, mark):
        self.mark = mark

    def holds(self, order):
        return order.has(self.mark)


class Both(Condition):
    def __init__(self, first, second):
        self.first, self.second = first, second
        self.answer = None

    def holds(self, order):
        if self.answer is None:
            self.answer = self.first.holds(order) and self.second.holds(order)
        return self.answer


class ConditionReader:
    def read(self, text):
        parts = [self._part(p.split()) for p in text.split(" and ")]
        whole = parts[0]
        for part in parts[1:]:
            whole = Both(whole, part)
        return whole

    def _part(self, words):
        if len(words) == 1:
            return Marked(words[0])
        name, sign, number = words
        return (Above if sign == ">" else Below)(name, int(number))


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
