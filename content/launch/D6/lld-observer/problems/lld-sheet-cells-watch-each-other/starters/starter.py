class Formula:
    def inputs(self):
        raise NotImplementedError

    def compute(self, values):
        raise NotImplementedError


class CellWatcher:
    def changed(self, cell, value):
        raise NotImplementedError


class Sheet:
    def value(self, cell):
        return 0  # TODO

    def set_number(self, cell, number):
        pass

    def set_formula(self, cell, formula):
        return False

    def watch(self, cell, watcher):
        pass


# ---- The program around your classes. ----
class Recipe(Formula):
    def __init__(self, cell, kind, names, made):
        self.cell, self.kind, self.names, self.made = cell, kind, names, made

    def inputs(self):
        return list(self.names)

    def compute(self, values):
        self.made.append(self.cell)
        return {"sum": sum, "max": max, "min": min}[self.kind](values)


class Eye(CellWatcher):
    def __init__(self, sheet, other, notes):
        self.sheet, self.other, self.notes = sheet, other, notes

    def changed(self, cell, value):
        self.notes.append(f"{cell}={value}/{self.other}={self.sheet.value(self.other)}")


def main():
    sheet, made, notes = Sheet(), [], []
    for _ in range(int(input())):
        command, cell, *a = input().split()
        if command == "value":
            print(sheet.value(cell))
        elif command == "watch":
            sheet.watch(cell, Eye(sheet, a[0], notes))
        else:
            made.clear()
            notes.clear()
            fine = True
            if command == "set":
                sheet.set_number(cell, int(a[0]))
            else:
                fine = sheet.set_formula(cell, Recipe(cell, a[0], a[2:], made))
            text = (" ".join(sorted(made)) or "-") + " | " + (" ".join(notes) or "-")
            print(text if fine else "loop " + text)


main()
