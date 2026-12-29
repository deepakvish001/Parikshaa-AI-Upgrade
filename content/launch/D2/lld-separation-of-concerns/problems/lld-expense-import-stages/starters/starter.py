class Expense:
    def __init__(self, day, category, amount):
        self.day, self.category, self.amount = day, category, amount


class Parsed:
    # error is "" when expense is there.
    def __init__(self, expense, error):
        self.expense, self.error = expense, error

    @staticmethod
    def good(expense):
        return Parsed(expense, "")

    @staticmethod
    def bad(error):
        return Parsed(None, error)


class Check:
    def problem(self, expense):
        raise NotImplementedError


class ExpenseStore:
    def save(self, expense):
        raise NotImplementedError


class Report:
    def saved(self, row, expense):
        raise NotImplementedError

    def failed(self, row, stage, why):
        raise NotImplementedError


class RowParser:
    def parse(self, row):
        return Parsed.bad("columns")  # TODO


class LimitCheck(Check):
    def __init__(self, most):
        pass

    def problem(self, expense):
        return ""


class LineReport(Report):
    def saved(self, row, expense):
        pass

    def failed(self, row, stage, why):
        pass

    def lines(self):
        return []

    def summary(self):
        return ""


class Importer:
    def __init__(self, parser, check, store, report):
        self._store, self._report = store, report

    # The old run: everything in one loop, and one word for every mistake.
    def run(self, rows):
        done = 0
        for number, row in enumerate(rows, 1):
            try:
                day, category, amount = row.split()
                expense = Expense(int(day), category, int(amount))
                if expense.day > 31 or expense.amount > 1000:
                    raise ValueError("limit")
                self._store.save(expense)
                self._report.saved(number, expense)
                done += 1
            except ValueError:
                self._report.failed(number, "row", "bad")
        return done


# ---- The program around your classes. ----
class BanCheck(Check):
    def __init__(self, category):
        self.category = category

    def problem(self, expense):
        return "banned" if expense.category == self.category else ""


class RoomStore(ExpenseStore):
    def __init__(self, room):
        self.room = room

    def save(self, expense):
        if self.room == 0:
            return False
        self.room -= 1
        return True


class SumReport(Report):
    def __init__(self):
        self.rupees = self.bad = 0

    def saved(self, row, expense):
        self.rupees += expense.amount

    def failed(self, row, stage, why):
        self.bad += 1


def main():
    check, store, rows = LimitCheck(1000), RoomStore(100), []
    for _ in range(int(input())):
        name, _, rest = input().partition(" ")
        if name == "row":
            rows.append(rest)
        elif name == "most":
            check = LimitCheck(int(rest))
        elif name == "ban":
            check = BanCheck(rest)
        elif name == "room":
            store = RoomStore(int(rest))
        else:
            report = LineReport() if name == "run" else SumReport()
            done = Importer(RowParser(), check, store, report).run(rows)
            rows = []
            if name == "run":
                for text in report.lines():
                    print(text)
                print(report.summary())
            else:
                print(done, report.rupees, report.bad)


main()
