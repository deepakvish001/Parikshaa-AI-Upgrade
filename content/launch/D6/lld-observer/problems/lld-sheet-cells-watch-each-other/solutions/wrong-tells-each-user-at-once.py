class Formula:
    def inputs(self):
        raise NotImplementedError

    def compute(self, values):
        raise NotImplementedError


class CellWatcher:
    def changed(self, cell, value):
        raise NotImplementedError


class Cell:
    def __init__(self, name):
        self.name, self.value = name, 0
        self.formula, self.inputs = None, []
        self.users, self.watchers = [], []

    def follow(self, formula, inputs):
        for cell in self.inputs:
            cell.users.remove(self)
        self.formula, self.inputs = formula, inputs
        for cell in inputs:
            cell.users.append(self)

    def compute(self):
        return self.formula.compute([cell.value for cell in self.inputs])


class Sheet:
    def __init__(self):
        self._cells = {}

    def value(self, cell):
        return self._cell(cell).value

    def watch(self, cell, watcher):
        self._cell(cell).watchers.append(watcher)

    def set_number(self, cell, number):
        start = self._cell(cell)
        start.follow(None, [])
        self._settle(start, number, self._reached_from(start))

    def set_formula(self, cell, formula):
        start = self._cell(cell)
        inputs = [self._cell(name) for name in formula.inputs()]
        reached = self._reached_from(start)
        if any(i in reached for i in inputs):
            return False
        start.follow(formula, inputs)
        self._settle(start, start.compute(), reached)
        return True

    def _cell(self, name):
        if name not in self._cells:
            self._cells[name] = Cell(name)
        return self._cells[name]

    def _reached_from(self, start):
        """The start and every cell that depends on it, inputs before users."""
        seen, order = set(), []

        def visit(cell):
            if cell not in seen:
                seen.add(cell)
                for user in cell.users:
                    visit(user)
                order.append(cell)

        visit(start)
        return order[::-1]

    def _settle(self, start, new_value, reached):
        before = {cell: cell.value for cell in reached}

        def spread(cell, value):
            if value != cell.value:
                cell.value = value
                for user in cell.users:
                    spread(user, user.compute())

        spread(start, new_value)
        changed = [cell for cell in reached if cell.value != before[cell]]
        for cell in sorted(changed, key=lambda c: c.name):
            for watcher in cell.watchers:
                watcher.changed(cell.name, cell.value)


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
