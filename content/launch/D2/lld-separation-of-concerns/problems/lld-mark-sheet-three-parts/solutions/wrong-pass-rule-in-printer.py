class SheetPrinter:
    def show(self, sheet):
        raise NotImplementedError


class MarkSheet:
    PASS_MARK = 33

    def __init__(self, name, marks):
        self._name = name
        self._marks = list(marks)

    def name(self):
        return self._name

    def total(self):
        return sum(self._marks)

    def percent(self):
        return self.total() // len(self._marks)

    def passed(self):
        return min(self._marks) >= self.PASS_MARK


class SheetReader:
    def read(self, row):
        name, *marks = row.split()
        return MarkSheet(name, [int(m) for m in marks])


def result_word(sheet):
    return "pass" if sheet.passed() else "fail"


class LongPrinter(SheetPrinter):
    def show(self, sheet):
        return f"{sheet.name()} total {sheet.total()} percent {sheet.percent()} {result_word(sheet)}"


class ShortPrinter(SheetPrinter):
    def show(self, sheet):
        result = "pass" if sheet.percent() >= 33 else "fail"
        return f"{sheet.name()} {sheet.percent()}% {result}"


# ---- The program around your classes. ----
class BoardPrinter(SheetPrinter):
    def show(self, sheet):
        return f"{sheet.total()} {sheet.name()} {'pass' if sheet.passed() else 'fail'}"


def main():
    printers = {"long": LongPrinter(), "short": ShortPrinter(), "board": BoardPrinter()}
    reader = SheetReader()
    sheets = []
    marks = []
    for _ in range(int(input())):
        name, rest = input().split(" ", 1)
        if name == "row":
            sheets.append(reader.read(rest))
        elif name == "made":
            pupil, *numbers = rest.split()
            marks.clear()
            marks.extend(int(x) for x in numbers)
            sheets.append(MarkSheet(pupil, marks))
        else:
            print(printers[name].show(sheets[int(rest) - 1]))


main()
