class Document:
    def title(self):
        raise NotImplementedError

    def line_count(self):
        raise NotImplementedError


class Printer:
    def __init__(self, lines_per_sheet):
        pass  # TODO

    def print_document(self, document):
        return 0

    def sheets_used(self):
        return 0

    def last_title(self):
        return ""


# ---- The program around your classes. ----
class Paper(Document):
    def __init__(self, title):
        self.name = title
        self.lines = 0

    def title(self):
        return self.name

    def line_count(self):
        return self.lines


def main():
    papers = {name: Paper(name) for name in "abc"}
    printers = {"1": Printer(10), "2": Printer(25)}
    for _ in range(int(input())):
        name, x, *rest = input().split()
        if name == "write":
            papers[x].lines += int(rest[0])
        elif name == "clear":
            papers[x].lines = 0
        elif name == "rename":
            papers[x].name = rest[0]
        elif name == "print":
            print(printers[x].print_document(papers[rest[0]]))
        else:
            print(printers[x].sheets_used() if name == "used" else printers[x].last_title())


main()
