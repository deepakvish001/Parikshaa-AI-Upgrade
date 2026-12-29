# A part has describe(). A maker is a function: maker(list of parts) returns a new part.
class Container:
    def __init__(self):
        self._rules = {}
        self._singles = {}
        self._started = False

    def put(self, name, lifetime, needs, maker):
        if self._started or name in self._rules:
            return False
        self._rules[name] = (lifetime, list(needs), maker)
        return True

    def check(self):
        names = sorted(self._rules)
        found = [f"missing:{n}:{x}" for n in names for x in self._rules[n][1] if x not in self._rules]
        reach = {n: self._reach(n, ("single", "request", "fresh")) for n in names}
        for n in names:
            circle = [m for m in names if m in reach[m] and (m == n or m in reach[n] or n in reach[m])]
            if circle and circle[0] == n:
                found.append("circle:" + "+".join(circle))
        for n in names:
            if self._rules[n][0] == "single":
                held = self._reach(n, ("fresh",))
                found += [f"captive:{n}:{x}" for x in sorted(held) if self._rules[x][0] == "request"]
        return found

    def _reach(self, start, through):
        seen, todo = set(), list(self._rules[start][1])
        while todo:
            name = todo.pop()
            if name in self._rules and name not in seen:
                seen.add(name)
                if self._rules[name][0] in through:
                    todo += self._rules[name][1]
        return seen

    def start(self):
        if self._started:
            return True
        if self.check():
            return False
        self._started = True
        for name in sorted(self._rules):
            if self._rules[name][0] == "single":
                self._part(name, {})
        return True

    def serve(self, name):
        if not self._started or name not in self._rules:
            return None
        return self._part(name, {})

    def _part(self, name, request):
        lifetime, needs, maker = self._rules[name]
        kept = {"single": self._singles, "request": request, "fresh": {}}[lifetime]
        if name not in kept:
            kept[name] = maker([self._part(x, request) for x in needs])
        return kept[name]


# ---- The program around your classes. ----
made = 0


class Thing:
    def __init__(self, name, needs):
        global made
        made += 1
        self.text = f"{name}#{made}"
        if needs:
            self.text += "(" + ",".join(x.describe() for x in needs) + ")"

    def describe(self):
        return self.text


def main():
    box = Container()
    needs = []
    for _ in range(int(input())):
        name, *a = input().split()
        if name == "new":
            box = Container()
        elif name == "put":
            needs[:] = a[3:]
            print("yes" if box.put(a[0], a[1], needs, lambda parts, label=a[0]: Thing(label, parts)) else "no")
            needs.clear()
        elif name == "check":
            print(" ".join(box.check()) or "-")
        elif name == "start":
            print("yes" if box.start() else "no")
        else:
            part = box.serve(a[0])
            print(part.describe() if part else "nothing")


main()
