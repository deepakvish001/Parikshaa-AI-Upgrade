class ReportReader:
    def titles(self):
        raise NotImplementedError

    def lines(self, title):
        raise NotImplementedError

    def author_of(self, title):
        raise NotImplementedError


class ReportWriter:
    def write(self, title, line):
        raise NotImplementedError

    def erase(self, title):
        raise NotImplementedError


class ReportStore(ReportReader, ReportWriter):
    """Today the store plays both roles itself."""

    def __init__(self):
        self.reports = {}  # title -> its lines
        self.authors = {}  # title -> its author
        self.author = "-"

    def reader(self):
        return self

    def writer(self, author):
        self.author = author
        return self

    def titles(self):
        return list(self.reports)

    def lines(self, title):
        return self.reports.get(title, [])

    def author_of(self, title):
        return self.authors.get(title, "-")

    def write(self, title, line):
        if self.authors.setdefault(title, self.author) != self.author:
            return False
        self.reports.setdefault(title, []).append(line)
        return True

    def erase(self, title):
        if self.authors.get(title) != self.author:
            return False
        del self.reports[title], self.authors[title]
        return True


# ---- The program around your classes. ----
class Office:
    def __init__(self):
        self.store = ReportStore()
        self.reader = self.store.reader()
        self.writers = {}

    def writer(self, author):
        if author not in self.writers:
            self.writers[author] = self.store.writer(author)
        return self.writers[author]


def face(f, word):
    return "both" if isinstance(f, ReportReader) and isinstance(f, ReportWriter) else word


def main():
    offices = {"main": Office()}
    now = offices["main"]
    for _ in range(int(input())):
        what, *a = input().split()
        if what == "use":
            if a[0] not in offices:
                offices[a[0]] = Office()
            now = offices[a[0]]
        elif what == "write":
            print("ok" if now.writer(a[0]).write(a[1], a[2]) else "no")
        elif what == "erase":
            print("ok" if now.writer(a[0]).erase(a[1]) else "no")
        elif what == "titles":
            print(" ".join(now.reader.titles()) or "-")
        elif what == "lines":
            print(" ".join(now.reader.lines(a[0])) or "-")
        elif what == "by":
            print(now.reader.author_of(a[0]))
        elif what == "spoil":
            for got in (now.reader.titles(), now.reader.lines(a[0])):
                if isinstance(got, list):
                    got.append("junk")
        else:
            print("reader", face(now.reader, "read"), "writer", face(now.writer(a[0]), "write"))


main()
