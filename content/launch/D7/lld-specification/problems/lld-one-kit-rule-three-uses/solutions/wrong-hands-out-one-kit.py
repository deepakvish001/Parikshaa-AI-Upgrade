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
        self._field, self._n = field, n

    def accepts(self, kit):
        return kit.get(self._field) >= self._n

    def lift(self, kit):
        if not self.accepts(kit):
            kit.set(self._field, self._n)


class AtMost(Rule):
    def __init__(self, field, n):
        self._field, self._n = field, n

    def accepts(self, kit):
        return kit.get(self._field) <= self._n

    def lift(self, kit):
        pass


class Every(Rule):
    def __init__(self, rules):
        self._rules = list(rules)

    def accepts(self, kit):
        return all(rule.accepts(kit) for rule in self._rules)

    def lift(self, kit):
        for rule in self._rules:
            rule.lift(kit)


class When(Rule):
    def __init__(self, field, n, rule):
        self._field, self._n, self._rule = field, n, rule

    def _counts_for(self, kit):
        return kit.get(self._field) >= self._n

    def accepts(self, kit):
        return not self._counts_for(kit) or self._rule.accepts(kit)

    def lift(self, kit):
        if self._counts_for(kit):
            self._rule.lift(kit)


class KitDesk:
    def __init__(self, rule):
        self._rule = rule

    def check(self, kit):
        return self._rule.accepts(kit)

    def filter(self, kits):
        return [kit for kit in kits if self._rule.accepts(kit)]

    def build(self):
        if not hasattr(self, "_made"):
            self._made = self._new()
        return self._made

    def _new(self):
        kit, before = Kit(0, 0, 0, 0), -1
        while kit.total() != before:
            before = kit.total()
            self._rule.lift(kit)
        return kit if self._rule.accepts(kit) else None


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
