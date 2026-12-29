class Split:
    def shares(self, total, count):
        raise NotImplementedError


def with_rest(parts, total):
    """The rupees that rounding left over go to the first people."""
    rest = total - sum(parts)
    return [part + (1 if i < rest else 0) for i, part in enumerate(parts)]


class EqualSplit(Split):
    def shares(self, total, count):
        return with_rest([total // count] * count, total)


class ExactSplit(Split):
    def __init__(self, amounts):
        self._amounts = list(amounts)

    def shares(self, total, count):
        fits = len(self._amounts) == count and sum(self._amounts) == total
        return list(self._amounts) if fits else []


class PercentSplit(Split):
    def __init__(self, percents):
        self._percents = list(percents)

    def shares(self, total, count):
        if len(self._percents) != count or sum(self._percents) != 100:
            return []
        return with_rest([total * p // 100 for p in self._percents], total)


class ExpenseBook:
    def __init__(self):
        self._balance = {}
        self._debt = {}

    def add_member(self, name):
        if name in self._balance:
            return False
        self._balance[name] = 0
        return True

    def add_expense(self, payer, amount, names, split):
        if any(name not in self._balance for name in [payer, *names]):
            return False
        known = isinstance(split, (EqualSplit, ExactSplit, PercentSplit))
        parts = split.shares(amount, len(names)) if known else []
        if len(parts) != len(names) or sum(parts) != amount:
            return False
        self._balance[payer] += amount
        for name, part in zip(names, parts):
            self._balance[name] -= part
            self._debt[name, payer] = self._debt.get((name, payer), 0) + part
        return True

    def balance(self, name):
        return self._balance.get(name, 0)

    def owes(self, from_name, to_name):
        there = self._debt.get((from_name, to_name), 0)
        back = self._debt.get((to_name, from_name), 0)
        return max(0, there - back)


# ---- The program around your classes. ----
class FixedSplit(Split):
    def __init__(self, each):
        self.each = each

    def shares(self, total, count):
        return [self.each] * count


def main():
    book, splits, given, people = ExpenseBook(), {}, [], []
    for _ in range(int(input())):
        name, *a = input().split()
        if name == "new":
            book = ExpenseBook()
        elif name == "member":
            print("yes" if book.add_member(a[0]) else "no")
        elif name == "equal":
            splits[a[0]] = EqualSplit()
        elif name == "fixed":
            splits[a[0]] = FixedSplit(int(a[1]))
        elif name in ("exact", "percent"):
            given[:] = [int(x) for x in a[2:]]
            splits[a[0]] = ExactSplit(given) if name == "exact" else PercentSplit(given)
        elif name == "spend":
            people[:] = a[4:]
            print("yes" if book.add_expense(a[0], int(a[1]), people, splits[a[2]]) else "no")
        else:
            print(book.balance(a[0]) if name == "balance" else book.owes(a[0], a[1]))


main()
