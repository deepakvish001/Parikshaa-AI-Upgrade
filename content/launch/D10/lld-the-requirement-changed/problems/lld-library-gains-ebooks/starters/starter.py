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


class PaperBook(Item):
    def __init__(self, title, copies):
        self.name = title
        self.copies = copies

    def title(self):
        return self.name

    def lend(self, day):
        return None  # TODO: new, today the library does this


class Ebook(Item):
    def __init__(self, title, seats, total):
        self.name = title  # new

    def title(self):
        return self.name

    def lend(self, day):
        return None  # new


class Library:
    """Today: every item is a paper book, and the library counts its copies."""

    def __init__(self, limit):
        self.limit = limit
        self.books = {}
        self.due_days = {}  # member -> {title: due day}

    def add_item(self, item):
        if item.title() in self.books or not isinstance(item, PaperBook):
            return False
        self.books[item.title()] = item
        return True

    def lend(self, member, title, day):
        if title not in self.books:
            return "unknown"
        if member not in self.due_days:
            self.due_days[member] = {}
        mine = self.due_days[member]
        if title in mine:
            return "has"
        if len(mine) >= self.limit:
            return "limit"
        for due in mine.values():
            if due < day:
                return "late"
        if self.books[title].copies == 0:
            return "none"
        self.books[title].copies -= 1
        mine[title] = day + 14
        return "ok"

    def give_back(self, member, title, day):
        if member not in self.due_days or title not in self.due_days[member]:
            return -1
        due = self.due_days[member].pop(title)
        self.books[title].copies += 1
        if day > due:
            return 2 * (day - due)
        return 0

    def loans(self, member, day):
        if member not in self.due_days:
            return []
        return [title + ":" + str(due) for title, due in self.due_days[member].items()]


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
