class Part:
    def label(self):
        raise NotImplementedError

    def close(self):
        raise NotImplementedError


class Maker:
    def make(self, parts):
        raise NotImplementedError


class Wiring:
    def __init__(self):
        self._recipes = []
        self._made = {}

    def add(self, name, needs, maker):
        self._recipes.append((name, needs, maker))
        return True

    def get(self, name):
        # TODO: this trusts the order in which the parts were added
        for known, needs, maker in self._recipes:
            if known not in self._made:
                self._made[known] = maker.make([self._made[n] for n in needs if n in self._made])
            if known == name:
                return self._made[known]
        raise ValueError("missing " + name)

    def close_all(self):
        for part in self._made.values():
            part.close()
        self._made.clear()


# ---- The program around your class. ----
class NotingPart(Part):
    def __init__(self, text):
        self.text = text

    def label(self):
        return self.text

    def close(self):
        print("closed", self.text)


class NotingMaker(Maker):
    total = 0

    def __init__(self, name):
        self.name = name

    def make(self, parts):
        NotingMaker.total += 1
        part = NotingPart(f"{self.name}#{NotingMaker.total}")
        print("made", part.label(), "with", " ".join(p.label() for p in parts) or "-")
        return part


def main():
    wirings, lists = {"main": Wiring()}, {}
    wiring = wirings["main"]
    for _ in range(int(input())):
        name, *a = input().split()
        if name == "in":
            if a[0] not in wirings:
                wirings[a[0]] = Wiring()
            wiring = wirings[a[0]]
        elif name == "add":
            lists[a[0]] = a[2:]
            print("yes" if wiring.add(a[0], lists[a[0]], NotingMaker(a[0])) else "no")
        elif name == "scribble":
            lists[a[0]].append(a[1])
        elif name == "close":
            wiring.close_all()
        else:
            try:
                print("got", wiring.get(a[0]).label())
            except ValueError as trouble:
                print("refused", trouble)


main()
