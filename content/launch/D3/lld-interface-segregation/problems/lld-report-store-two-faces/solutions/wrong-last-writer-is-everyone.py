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


class Report:
    def __init__(self, author):
        self.author, self.lines = author, []


class ReaderFace(ReportReader):
    def __init__(self, reports):
        self._reports = reports

    def titles(self):
        return list(self._reports)

    def lines(self, title):
        report = self._reports.get(title)
        return list(report.lines) if report else []

    def author_of(self, title):
        report = self._reports.get(title)
        return report.author if report else "-"


class WriterFace(ReportWriter):
    def __init__(self, reports, author):
        self._reports, self._author = reports, author

    def write(self, title, line):
        report = self._reports.setdefault(title, Report(self._author))
        if report.author != self._author:
            return False
        report.lines.append(line)
        return True

    def erase(self, title):
        report = self._reports.get(title)
        if report is None or report.author != self._author:
            return False
        del self._reports[title]
        return True


class ReportStore:
    def __init__(self):
        self._reports = {}

    def reader(self):
        return ReaderFace(self._reports)

    def writer(self, author):
        self._one = getattr(self, "_one", None) or WriterFace(self._reports, author)
        self._one._author = author
        return self._one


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
