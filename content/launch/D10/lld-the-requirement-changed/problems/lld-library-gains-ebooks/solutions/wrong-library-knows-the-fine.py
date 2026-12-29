class Loan:
    def due(self):
        raise NotImplementedError

    def is_open(self, day):
        raise NotImplementedError

    def give_back(self, day):
        raise NotImplementedError


class Item:
    def title(self):
        raise NotImplementedError

    def lend(self, day):
        raise NotImplementedError


class PaperLoan(Loan):
    def __init__(self, due):
        self._due = due
        self._back = False

    def due(self):
        return self._due

    def is_open(self, day):
        return not self._back

    def give_back(self, day):
        self._back = True
        return 2 * max(0, day - self._due)


class EbookLoan(Loan):
    def __init__(self, due):
        self._due = due
        self._back = False

    def due(self):
        return self._due

    def is_open(self, day):
        return not self._back and day <= self._due

    def give_back(self, day):
        self._back = True
        return 0


class PaperBook(Item):
    def __init__(self, title, copies):
        self._title, self._copies = title, copies
        self._out = []

    def title(self):
        return self._title

    def lend(self, day):
        self._out = [loan for loan in self._out if loan.is_open(day)]
        if len(self._out) >= self._copies:
            return None
        self._out.append(PaperLoan(day + 14))
        return self._out[-1]


class Ebook(Item):
    def __init__(self, title, seats, total):
        self._title, self._seats, self._left = title, seats, total
        self._readers = []

    def title(self):
        return self._title

    def lend(self, day):
        self._readers = [loan for loan in self._readers if loan.is_open(day)]
        if len(self._readers) >= self._seats or self._left == 0:
            return None
        self._left -= 1
        self._readers.append(EbookLoan(day + 7))
        return self._readers[-1]


class Library:
    def __init__(self, limit):
        self._limit = limit
        self._items = {}
        self._loans = {}  # member -> [(title, loan)]

    def add_item(self, item):
        if item.title() in self._items:
            return False
        self._items[item.title()] = item
        return True

    def _open(self, member, day):
        mine = [(title, loan) for title, loan in self._loans.get(member, []) if loan.is_open(day)]
        self._loans[member] = mine
        return mine

    def lend(self, member, title, day):
        if title not in self._items:
            return "unknown"
        mine = self._open(member, day)
        if any(name == title for name, _ in mine):
            return "has"
        if len(mine) >= self._limit:
            return "limit"
        if any(loan.due() < day for _, loan in mine):
            return "late"
        loan = self._items[title].lend(day)
        if loan is None:
            return "none"
        mine.append((title, loan))
        return "ok"

    def give_back(self, member, title, day):
        for name, loan in self._open(member, day):
            if name == title:
                loan.give_back(day)
                return 2 * max(0, day - loan.due())
        return -1

    def loans(self, member, day):
        return [f"{title}:{loan.due()}" for title, loan in self._open(member, day)]


# ---- The program around your classes. ----
class GameLoan(Loan):
    def __init__(self, due):
        self.last, self.out = due, True

    def due(self):
        return self.last

    def is_open(self, day):
        return self.out

    def give_back(self, day):
        self.out = False
        return 10 if day > self.last else 0


class BoardGame(Item):
    def __init__(self, title):
        self.name, self.loan = title, None

    def title(self):
        return self.name

    def lend(self, day):
        if self.loan and self.loan.out:
            return None
        self.loan = GameLoan(day + 3)
        return self.loan


def main():
    library = None
    for _ in range(int(input())):
        name, *a = input().split()
        if name == "library":
            library = Library(int(a[0]))
        elif name == "lend":
            print(library.lend(a[0], a[1], int(a[2])))
        elif name == "back":
            print(library.give_back(a[0], a[1], int(a[2])))
        elif name == "loans":
            print(" ".join(library.loans(a[0], int(a[1]))) or "-")
        else:
            if name == "paper":
                item = PaperBook(a[0], int(a[1]))
            elif name == "ebook":
                item = Ebook(a[0], int(a[1]), int(a[2]))
            else:
                item = BoardGame(a[0])
            print("yes" if library.add_item(item) else "no")


main()
