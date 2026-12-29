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


class Condition:
    def __init__(self, field, operator, number):
        self._field, self._operator, self._number = field, operator, number

    def holds_for(self, ticket):
        return ticket.has(self._field) and self._operator.holds(ticket.get(self._field), self._number)


class LoadedRule:
    def __init__(self, name, priority, person, conditions):
        self.name, self.priority, self.person = name, priority, person
        self._conditions = conditions

    def fits(self, ticket):
        return all(condition.holds_for(ticket) for condition in self._conditions)


class Late(Operator):
    def __init__(self, operators, word):
        self._operators, self._word = operators, word

    def holds(self, value, number):
        return self._operators[self._word].holds(value, number)


class RuleTable:
    def __init__(self):
        self._operators = {}
        self._rules = []  # highest priority first, then as loaded

    def add_operator(self, word, operator):
        self._operators[word] = operator

    def load(self, text):
        name, priority, person, *rest = text.split()
        conditions = []
        for field, word, number in zip(rest[::3], rest[1::3], rest[2::3]):
            if word not in self._operators:
                return "refused"
            conditions.append(Condition(field, Late(self._operators, word), int(number)))
        others = [rule for rule in self._rules if rule.name != name]
        answer = "added" if len(others) == len(self._rules) else "replaced"
        others.append(LoadedRule(name, int(priority), person, conditions))
        self._rules = sorted(others, key=lambda rule: -rule.priority)
        return answer

    def decide(self, ticket):
        for rule in self._rules:
            if rule.fits(ticket):
                return rule.person
        return "nobody"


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
