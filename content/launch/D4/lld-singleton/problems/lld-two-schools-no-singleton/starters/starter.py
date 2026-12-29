class Book:
    _one = None

    def __init__(self):
        self._dues = {}
        self._last_roll = 0
        self._last_receipt = 0

    @classmethod
    def get_instance(cls):
        if cls._one is None:
            cls._one = cls()
        return cls._one

    def enrol(self, name, fee):
        if name in self._dues:
            return 0
        self._dues[name] = fee
        self._last_roll += 1
        return self._last_roll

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
        self._fee = fee  # TODO: the book is not used yet

    def admit(self, name):
        return Book.get_instance().enrol(name, self._fee)


class FeeDesk:
    def __init__(self, book):
        self._taken = 0

    def pay(self, name, amount):
        if amount > Book.get_instance().due(name):
            return 0
        Book.get_instance().lower_due(name, amount)
        self._taken += amount
        return Book.get_instance().next_receipt()

    def taken(self):
        return self._taken


class Report:
    def __init__(self, book):
        pass

    def owing(self):
        return Book.get_instance().owing()

    def total_due(self):
        return sum(Book.get_instance().due(name) for name in self.owing())


class School:
    def __init__(self, fee):
        self._fee = fee

    def book(self):
        return Book.get_instance()

    def admissions(self):
        return Admissions(self.book(), self._fee)

    def fee_desk(self, number):
        return FeeDesk(self.book())

    def report(self):
        return Report(self.book())

    def transfer(self, name, other):
        return 0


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
