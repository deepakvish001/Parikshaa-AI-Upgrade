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


class Number(Rule):
    def __init__(self, number):
        self.number = number

    def value(self, variables):
        return self.number


class Variable(Rule):
    def __init__(self, name, place):
        self.name, self.place = name, place

    def value(self, variables):
        if self.name not in variables:
            raise RuleError(self.place, "variable")
        return variables[self.name]


class Call(Rule):
    def __init__(self, helpers, name, parts):
        self.helpers, self.name, self.parts = helpers, name, parts

    def value(self, variables):
        return self.helpers[self.name].answer([part.value(variables) for part in self.parts])


class And(Rule):
    def __init__(self, left, right):
        self.left, self.right = left, right

    def value(self, variables):
        return int(self.left.value(variables) != 0 and self.right.value(variables) != 0)


class Or(Rule):
    def __init__(self, left, right):
        self.left, self.right = left, right

    def value(self, variables):
        return int(self.left.value(variables) != 0 or self.right.value(variables) != 0)


class Sum(Rule):
    WORK = {
        "+": lambda a, b: a + b,
        "-": lambda a, b: a - b,
        "<": lambda a, b: int(a < b),
        ">": lambda a, b: int(a > b),
        "=": lambda a, b: int(a == b),
    }

    def __init__(self, sign, left, right):
        self.work, self.left, self.right = self.WORK[sign], left, right

    def value(self, variables):
        return self.work(self.left.value(variables), self.right.value(variables))


class WordReader:
    LEVELS = [("or",), ("and",), ("<", ">", "="), ("+", "-")]

    def __init__(self, words, helpers):
        self.words, self.helpers, self.at = words, helpers, 0

    def whole(self):
        rule = self.level(0)
        if self.at < len(self.words):
            self.fail()
        return rule

    def peek(self):
        return self.words[self.at] if self.at < len(self.words) else ""

    def fail(self):
        raise RuleError(self.at + 1, "unexpected")

    def expect(self, word):
        if self.peek() != word:
            self.fail()
        self.at += 1

    def level(self, k):
        if k == len(self.LEVELS):
            return self.piece()
        rule = self.level(k + 1)
        while self.peek() in self.LEVELS[k]:
            sign = self.peek()
            self.at += 1
            right = self.level(k + 1)
            rule = Or(rule, right) if sign == "or" else And(rule, right) if sign == "and" else Sum(sign, rule, right)
        return rule

    def piece(self):
        word, place = self.peek(), self.at + 1
        if word == "(":
            self.at += 1
            rule = self.level(0)
            self.expect(")")
            return rule
        if not word.isalnum() or word in ("and", "or"):
            self.fail()
        self.at += 1
        if word.isdigit():
            return Number(int(word))
        return self.call(word, place) if self.peek() == "(" else Variable(word, place)

    def call(self, name, place):
        if name not in self.helpers:
            raise RuleError(place, "helper")
        helper, parts = self.helpers[name], []
        self.expect("(")
        if self.peek() != ")":
            parts.append(self.level(0))
            while self.peek() == ",":
                self.at += 1
                parts.append(self.level(0))
        self.expect(")")
        if len(parts) != helper.inputs():
            raise RuleError(place, "inputs")
        return Call(self.helpers, name, parts)


class RuleBook:
    def __init__(self):
        self._helpers = {}

    def add_helper(self, name, helper):
        self._helpers[name] = helper

    def read(self, text):
        return WordReader(text.split(), self._helpers).whole()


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
