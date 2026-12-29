class Split:
    def shares(self, total, count):
        raise NotImplementedError


class EqualSplit(Split):
    def shares(self, total, count):
        return []  # TODO


class ExactSplit(Split):
    def __init__(self, amounts):
        pass

    def shares(self, total, count):
        return []


class PercentSplit(Split):
    def __init__(self, percents):
        pass

    def shares(self, total, count):
        return []


class ExpenseBook:
    def add_member(self, name):
        return False

    def add_expense(self, payer, amount, names, split):
        return False

    def balance(self, name):
        return 0

    def owes(self, from_name, to_name):
        return 0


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
