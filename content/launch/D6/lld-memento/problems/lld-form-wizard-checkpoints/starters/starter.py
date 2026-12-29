class Route:
    def next(self, page, form):
        raise NotImplementedError


class Wizard:
    def __init__(self, route, first):
        pass  # TODO

    def page(self):
        return ""

    def fill(self, field, value):
        return False

    def form(self):
        return []

    def forward(self):
        return False

    def mark(self, name):
        pass

    def go_back(self, name):
        return False

    def marks(self):
        return []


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
