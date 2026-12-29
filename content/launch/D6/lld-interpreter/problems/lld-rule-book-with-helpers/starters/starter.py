class RuleError(Exception):
    def __init__(self, place, reason):
        super().__init__(f"{place} {reason}")
        self.place, self.reason = place, reason


class Helper:
    def inputs(self):
        raise NotImplementedError

    def answer(self, values):
        raise NotImplementedError


class Rule:
    def value(self, variables):
        raise NotImplementedError


class RuleBook:
    def add_helper(self, name, helper):
        pass  # TODO

    def read(self, text):
        raise RuleError(1, "unexpected")


# ---- The program around your classes. ----
class Ready(Helper):
    def __init__(self, count, work):
        self.count, self.work = count, work

    def inputs(self):
        return self.count

    def answer(self, values):
        return self.work(values)


class Tick(Helper):
    def __init__(self):
        self.now = 0

    def inputs(self):
        return 0

    def answer(self, values):
        self.now += 1
        return self.now


KINDS = {
    "max": lambda: Ready(2, lambda v: max(v[0], v[1])),
    "twice": lambda: Ready(1, lambda v: 2 * v[0]),
    "mid": lambda: Ready(3, lambda v: sorted(v)[1]),
    "tick": Tick,
}


def main():
    books, rules, variables = {"a": RuleBook(), "b": RuleBook()}, {}, {}
    for _ in range(int(input())):
        name, *a = input().split()
        try:
            if name == "helper":
                books[a[0]].add_helper(a[1], KINDS[a[2]]())
            elif name == "set":
                variables[a[0]] = int(a[1])
            elif name == "drop":
                variables.pop(a[0], None)
            elif name == "rule":
                rules[a[0]] = books[a[1]].read(" ".join(a[2:]))
                print("ok")
            else:
                print(rules[a[0]].value(variables) if a[0] in rules else "none")
        except RuleError as error:
            print(error.place, error.reason)


main()
