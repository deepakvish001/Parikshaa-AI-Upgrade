class SheetPrinter:
    def show(self, sheet):
        raise NotImplementedError


def old_mark_sheet(row):
    # The old function. It works, but it has only one form.
    words = row.split()
    total = 0
    result = "pass"
    for word in words[1:]:
        total += int(word)
        if int(word) < 33:
            result = "fail"
    percent = total // (len(words) - 1)
    return f"{words[0]} total {total} percent {percent} {result}"


class MarkSheet:
    def __init__(self, name, marks):
        pass  # TODO

    def name(self):
        return ""

    def total(self):
        return 0

    def percent(self):
        return 0

    def passed(self):
        return False


class SheetReader:
    def read(self, row):
        return MarkSheet("", [])


class LongPrinter(SheetPrinter):
    def show(self, sheet):
        return ""


class ShortPrinter(SheetPrinter):
    def show(self, sheet):
        return ""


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
