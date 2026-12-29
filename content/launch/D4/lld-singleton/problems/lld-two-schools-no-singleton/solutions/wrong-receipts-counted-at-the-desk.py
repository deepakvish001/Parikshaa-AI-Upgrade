class Book:
    def __init__(self):
        self._dues = {}
        self._last_roll = 0
        self._last_receipt = 0

    def enrol(self, name, fee):
        if name in self._dues:
            return 0
        self._dues[name] = fee
        self._last_roll += 1
        return self._last_roll

    def has(self, name):
        return name in self._dues

    def remove(self, name):
        del self._dues[name]

    def due(self, name):
        return self._dues.get(name, 0)

    def lower_due(self, name, amount):
        self._dues[name] -= amount

    def next_receipt(self):
        self._last_receipt += 1
        return self._last_receipt

    def owing(self):
        return [name for name, due in self._dues.items() if due > 0]


class Admissions:
    def __init__(self, book, fee):
        self._book, self._fee = book, fee

    def admit(self, name):
        return self._book.enrol(name, self._fee)


class FeeDesk:
    def __init__(self, book):
        self._book = book
        self._taken = 0

    def pay(self, name, amount):
        if amount > self._book.due(name):
            return 0
        self._book.lower_due(name, amount)
        self._taken += amount
        self._receipts = getattr(self, "_receipts", 0) + 1
        return self._receipts

    def taken(self):
        return self._taken


class Report:
    def __init__(self, book):
        self._book = book

    def owing(self):
        return self._book.owing()

    def total_due(self):
        return sum(self._book.due(name) for name in self.owing())


class School:
    def __init__(self, fee):
        self._book = Book()
        self._admissions = Admissions(self._book, fee)
        self._report = Report(self._book)
        self._desks = {}

    def book(self):
        return self._book

    def admissions(self):
        return self._admissions

    def fee_desk(self, number):
        if number not in self._desks:
            self._desks[number] = FeeDesk(self._book)
        return self._desks[number]

    def report(self):
        return self._report

    def transfer(self, name, other):
        if not self._book.has(name) or self._book.due(name) > 0 or other.book().has(name):
            return 0
        self._book.remove(name)
        return other.admissions().admit(name)


# ---- The program around your classes. ----
def main():
    schools = {}
    for _ in range(int(input())):
        name, s, *a = input().split()
        if name == "school":
            schools[s] = School(int(a[0]))
            continue
        school = schools[s]
        if name == "admit":
            print(school.admissions().admit(a[0]))
        elif name == "pay":
            print(school.fee_desk(int(a[0])).pay(a[1], int(a[2])))
        elif name == "visitor":
            print(FeeDesk(school.book()).pay(a[0], int(a[1])))
        elif name == "taken":
            print(school.fee_desk(int(a[0])).taken())
        elif name == "owing":
            print(" ".join(school.report().owing()) or "-")
        elif name == "total":
            print(school.report().total_due())
        else:
            print(school.transfer(a[0], schools[a[1]]))


main()
