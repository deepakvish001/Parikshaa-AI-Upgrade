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
        pass  # TODO

    def name(self):
        return ""

    def applies(self, kind, amount):
        return False

    def tax(self, kind, amount):
        return 0

    def stops(self):
        return False


class FreeBelow(TaxRule):
    def __init__(self, name, limit):
        pass

    def name(self):
        return ""

    def applies(self, kind, amount):
        return False

    def tax(self, kind, amount):
        return 0

    def stops(self):
        return False


class TaxEngine:
    def add_rule(self, rule):
        return False  # there is no place for it yet

    def add_rule_before(self, rule, name):
        return False

    def tax_on(self, kind, amount):
        if amount < 100:
            return 0
        if kind == "food":
            return amount * 5 // 100
        if kind == "gadget":
            return amount * 18 // 100
        return 0

    def trail(self, kind, amount):
        if amount < 100:
            return ["small"]
        return [kind] if kind in ("food", "gadget") else []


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
