class Route:
    def next(self, page, form):
        raise NotImplementedError


class _Checkpoint:
    def __init__(self, name, page, form):
        self.name, self.page, self.form = name, page, form


class Wizard:
    def __init__(self, route, first):
        self._route = route
        self._page = first
        self._form = {}
        self._checkpoints = []  # oldest first

    def page(self):
        return self._page

    def fill(self, field, value):
        if self._page == "end":
            return False
        self._form[field] = value
        return True

    def form(self):
        return [f"{field}={self._form[field]}" for field in sorted(self._form)]

    def forward(self):
        if self._page == "end":
            return False
        self._page = self._route.next(self._page, self._form)
        return True

    def mark(self, name):
        self._checkpoints = [c for c in self._checkpoints if c.name != name]
        self._checkpoints.append(_Checkpoint(name, self._page, dict(self._form)))

    def go_back(self, name):
        for i, c in enumerate(self._checkpoints):
            if c.name == name:
                self._page = c.page
                self._form = dict(c.form)
                del self._checkpoints[i + 1:]
                return True
        return False

    def marks(self):
        return [c.name for c in self._checkpoints]


# ---- The program around your classes. ----
class Ways(Route):
    def __init__(self):
        self.rules = []
        self.asked = 0

    def next(self, page, form):
        self.asked += 1
        for at, field, value, target in reversed(self.rules):
            if at == page and (field == "any" or form.get(field) == value):
                return target
        return "end"


def main():
    ways = Ways()
    wizards = [Wizard(ways, "start"), Wizard(ways, "start")]
    w = wizards[0]
    for _ in range(int(input())):
        name, *a = input().split()
        if name == "way":
            ways.rules.append(a)
        elif name == "use":
            w = wizards[int(a[0]) - 1]
        elif name == "fill":
            print("yes" if w.fill(a[0], a[1]) else "no")
        elif name == "forward":
            print("yes" if w.forward() else "no", w.page())
        elif name == "page":
            print(w.page())
        elif name == "form":
            print(" ".join(w.form()) or "-")
        elif name == "mark":
            w.mark(a[0])
        elif name == "back":
            print("yes" if w.go_back(a[0]) else "no")
        elif name == "marks":
            print(" ".join(w.marks()) or "-")
        else:
            print(ways.asked)


main()
