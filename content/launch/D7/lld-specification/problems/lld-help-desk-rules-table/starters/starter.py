class Ticket:
    def __init__(self, fields):
        self._fields = dict(fields)

    def has(self, field):
        return field in self._fields

    def get(self, field):
        return self._fields[field]


class Operator:
    def holds(self, value, number):
        raise NotImplementedError


class RuleTable:
    def __init__(self):
        pass  # TODO

    def add_operator(self, word, operator):
        pass

    def load(self, text):
        return ""

    def decide(self, ticket):
        return ""


# ---- The program around your classes. ----
class Kind(Operator):
    def __init__(self, kind):
        self.kind = kind

    def holds(self, value, number):
        if self.kind == "atleast":
            return value >= number
        if self.kind == "atmost":
            return value <= number
        return value == number if self.kind == "equal" else value % number == 0


def main():
    tables = {"a": RuleTable(), "b": RuleTable()}
    table = tables["a"]
    for _ in range(int(input())):
        word, _, rest = input().strip().partition(" ")
        a = rest.split()
        if word == "use":
            table = tables[rest]
        elif word == "op":
            table.add_operator(a[0], Kind(a[1]))
        elif word == "load":
            print(table.load(rest))
        else:
            print(table.decide(Ticket(zip(a[::2], map(int, a[1::2])))))


main()
