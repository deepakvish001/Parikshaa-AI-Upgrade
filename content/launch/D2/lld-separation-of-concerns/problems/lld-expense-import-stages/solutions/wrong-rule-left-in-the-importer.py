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
        words = row.split()
        if len(words) != 3:
            return Parsed.bad("columns")
        day, category, amount = words
        if not (day.isdigit() and amount.isdigit()):
            return Parsed.bad("number")
        return Parsed.good(Expense(int(day), category, int(amount)))


class LimitCheck(Check):
    def __init__(self, most):
        self._most = most

    def problem(self, expense):
        if not 1 <= expense.day <= 31:
            return "day"
        return "" if 1 <= expense.amount <= self._most else "amount"


class LineReport(Report):
    def __init__(self):
        self._lines = []
        self._counts = {"saved": 0, "parse": 0, "check": 0, "save": 0}

    def saved(self, row, expense):
        self._counts["saved"] += 1

    def failed(self, row, stage, why):
        self._counts[stage] += 1
        self._lines.append(f"{row} {stage} {why}")

    def lines(self):
        return list(self._lines)

    def summary(self):
        return " ".join(f"{name} {times}" for name, times in self._counts.items())


class Importer:
    def __init__(self, parser, check, store, report):
        self._parser, self._check = parser, check
        self._store, self._report = store, report

    def run(self, rows):
        return sum(self._take(number, row) for number, row in enumerate(rows, 1))

    def _take(self, number, row):
        parsed = self._parser.parse(row)
        if parsed.error:
            return self._refuse(number, "parse", parsed.error)
        problem = self._check.problem(parsed.expense)
        if not 1 <= parsed.expense.day <= 31:
            problem = "day"
        if problem:
            return self._refuse(number, "check", problem)
        if not self._store.save(parsed.expense):
            return self._refuse(number, "save", "refused")
        self._report.saved(number, parsed.expense)
        return 1

    def _refuse(self, number, stage, why):
        self._report.failed(number, stage, why)
        return 0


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
