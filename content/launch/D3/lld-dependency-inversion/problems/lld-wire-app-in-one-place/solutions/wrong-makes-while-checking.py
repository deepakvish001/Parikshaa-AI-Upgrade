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
        self._recipes = {}
        self._made = {}

    def add(self, name, needs, maker):
        if name in self._recipes:
            return False
        self._recipes[name] = (list(needs), maker)
        return True

    def get(self, name):
        self._check(name, [], set())
        return self._make(name)

    def close_all(self):
        for part in reversed(list(self._made.values())):
            part.close()
        self._made.clear()

    def _check(self, name, path, fine):
        if name in self._made or name in fine:
            return
        if name in path:
            raise ValueError("circle " + " ".join(path[path.index(name):] + [name]))
        if name not in self._recipes:
            raise ValueError("missing " + name)
        for need in self._recipes[name][0]:
            self._check(need, path + [name], fine)
        self._make(name)

    def _make(self, name):
        if name not in self._made:
            needs, maker = self._recipes[name]
            parts = []
            for need in needs:
                parts.append(self._make(need))
            self._made[name] = maker.make(parts)
        return self._made[name]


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
