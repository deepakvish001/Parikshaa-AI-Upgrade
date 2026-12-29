FIELDS = ["plates", "spoons", "cups", "bowls"]


class Kit:
    def __init__(self, plates, spoons, cups, bowls):
        self._counts = dict(zip(FIELDS, [plates, spoons, cups, bowls]))

    def get(self, field):
        return self._counts[field]

    def set(self, field, n):
        self._counts[field] = n

    def total(self):
        return sum(self._counts.values())

    def copy(self):
        return Kit(*self._counts.values())


class Rule:
    def accepts(self, kit):
        raise NotImplementedError

    def lift(self, kit):
        raise NotImplementedError


class AtLeast(Rule):
    def __init__(self, field, n):
        pass  # TODO

    def accepts(self, kit):
        return False

    def lift(self, kit):
        pass


class AtMost(Rule):
    def __init__(self, field, n):
        pass

    def accepts(self, kit):
        return False

    def lift(self, kit):
        pass


class Every(Rule):
    def __init__(self, rules):
        pass

    def accepts(self, kit):
        return False

    def lift(self, kit):
        pass


class When(Rule):
    def __init__(self, field, n, rule):
        pass

    def accepts(self, kit):
        return False

    def lift(self, kit):
        pass


class KitDesk:
    def __init__(self, rule):
        pass

    def check(self, kit):
        return False

    def filter(self, kits):
        return []

    def build(self):
        return None


# ---- The program around your classes. ----
class NoFewer(Rule):
    def __init__(self, a, b):
        self.a, self.b = a, b

    def accepts(self, kit):
        return kit.get(self.a) >= kit.get(self.b)

    def lift(self, kit):
        kit.set(self.a, max(kit.get(self.a), kit.get(self.b)))


def main():
    rules, desks, shelf = {}, {}, {}
    for _ in range(int(input())):
        word, name, *a = input().split()
        made = None
        if word == "atleast":
            made = AtLeast(a[0], int(a[1]))
        elif word == "atmost":
            made = AtMost(a[0], int(a[1]))
        elif word == "every":
            made = Every([rules[r] for r in a[1:]])
        elif word == "when":
            made = When(a[0], int(a[1]), rules[a[2]])
        elif word == "nofewer":
            made = NoFewer(a[0], a[1])
        elif word == "kit":
            shelf[name] = Kit(*map(int, a))
        elif word == "check":
            print("yes" if desks[name].check(shelf[a[0]]) else "no")
        elif word == "filter":
            got = desks[name].filter(list(shelf.values()))
            print(*([k for kit in got for k in shelf if shelf[k] is kit] or ["-"]))
        else:
            kit = desks[name].build() if word == "build" else shelf[a[0]].copy()
            if word == "lift":
                rules[name].lift(kit)
            print(*([kit.get(f) for f in FIELDS] if kit else ["none"]))
            if kit:
                kit.set("plates", kit.get("plates") + 1)
        if made:
            rules[name], desks[name] = made, KitDesk(made)


main()
