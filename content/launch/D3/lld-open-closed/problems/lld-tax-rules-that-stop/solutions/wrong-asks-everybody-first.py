class TaxRule:
    def name(self):
        raise NotImplementedError

    def applies(self, kind, amount):
        raise NotImplementedError

    def tax(self, kind, amount):
        raise NotImplementedError

    def stops(self):
        raise NotImplementedError


class PercentTax(TaxRule):
    def __init__(self, name, kind, percent):
        self._name, self._kind, self._percent = name, kind, percent

    def name(self):
        return self._name

    def applies(self, kind, amount):
        return kind == self._kind

    def tax(self, kind, amount):
        return amount * self._percent // 100

    def stops(self):
        return False


class FreeBelow(TaxRule):
    def __init__(self, name, limit):
        self._name, self._limit = name, limit

    def name(self):
        return self._name

    def applies(self, kind, amount):
        return amount < self._limit

    def tax(self, kind, amount):
        return 0

    def stops(self):
        return True


class TaxEngine:
    def __init__(self):
        self._rules = []

    def add_rule(self, rule):
        return self._insert(len(self._rules), rule)

    def add_rule_before(self, rule, name):
        return self._insert(self._place(name), rule)

    def tax_on(self, kind, amount):
        return sum(rule.tax(kind, amount) for rule in self._counted(kind, amount))

    def trail(self, kind, amount):
        return [rule.name() for rule in self._counted(kind, amount)]

    def _counted(self, kind, amount):
        counted = []
        for rule in [r for r in self._rules if r.applies(kind, amount)]:
            if rule:
                counted.append(rule)
                if rule.stops():
                    break
        return counted

    def _place(self, name):
        return next((i for i, rule in enumerate(self._rules) if rule.name() == name), -1)

    def _insert(self, place, rule):
        if place < 0 or self._place(rule.name()) >= 0:
            return False
        self._rules.insert(place, rule)
        return True


# ---- The program around your classes. ----
class Cess(TaxRule):
    asked = 0

    def __init__(self, name, start, flat, stop):
        self._name, self._start, self._flat, self._stop = name, start, flat, stop

    def name(self):
        return self._name

    def applies(self, kind, amount):
        Cess.asked += 1
        return amount >= self._start

    def tax(self, kind, amount):
        return self._flat

    def stops(self):
        return self._stop


def main():
    engine = TaxEngine()
    for _ in range(int(input())):
        command, *a = input().split()
        if command == "new":
            engine = TaxEngine()
            Cess.asked = 0
        elif command == "asked":
            print(Cess.asked)
        elif command == "tax":
            print(engine.tax_on(a[0], int(a[1])))
        elif command == "trail":
            print(" ".join(engine.trail(a[0], int(a[1]))) or "-")
        else:
            if command == "percent":
                rule = PercentTax(a[1], a[2], int(a[3]))
            elif command == "free":
                rule = FreeBelow(a[1], int(a[2]))
            else:
                rule = Cess(a[1], int(a[2]), int(a[3]), a[4] == "yes")
            added = engine.add_rule(rule) if a[0] == "-" else engine.add_rule_before(rule, a[0])
            print("yes" if added else "no")


main()
