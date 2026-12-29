# A fare has of(km). A maker is a function: maker(parts) returns a new fare, and parts has get(name).
# A wrapper is a function: wrapper(fare) returns a fare around it.
class OneBuild:
    def __init__(self, makers, wrappers):
        self._makers, self._wrappers = makers, wrappers
        self._made = {}

    def get(self, name):
        if name not in self._made:
            fare = self._makers[name](self)
            for wrapper in reversed(self._wrappers.get(name, [])):
                fare = wrapper(fare)
            self._made[name] = fare
        return self._made[name]


class Wiring:
    def __init__(self):
        self._makers = {}
        self._wrappers = {}

    def provide(self, name, maker):
        self._makers[name] = maker

    def wrap(self, name, wrapper):
        self._wrappers.setdefault(name, []).append(wrapper)

    def replace(self, name, maker):
        copy = Wiring()
        copy._makers = {**self._makers, name: maker}
        copy._wrappers = {part: list(all_) for part, all_ in self._wrappers.items() if part != name}
        return copy

    def build(self, name):
        return OneBuild(self._makers, self._wrappers).get(name)


# ---- The program around your classes. ----
made = 0


class Rule:
    def __init__(self, rule):
        self.rule = rule

    def of(self, km):
        return self.rule(km)


def counted(make):
    def maker(parts):
        global made
        made += 1
        return make(parts)
    return maker


def total(fares):
    return Rule(lambda km: sum(fare.of(km) for fare in fares))


def main():
    global made
    wirings = {"main": Wiring()}
    for _ in range(int(input())):
        name, w, *a = input().split()
        n = int(a[-1]) if name != "sum" else 0
        wiring = wirings[w]
        if name == "rate":
            wiring.provide(a[0], counted(lambda parts, n=n: Rule(lambda km: n * km)))
        elif name == "sum":
            wiring.provide(a[0], counted(lambda parts, needs=a[2:]: total([parts.get(x) for x in needs])))
        elif name == "plus":
            wiring.wrap(a[0], lambda fare, n=n: Rule(lambda km: fare.of(km) + n))
        elif name == "cap":
            wiring.wrap(a[0], lambda fare, n=n: Rule(lambda km: min(n, fare.of(km))))
        elif name == "fake":
            wirings[a[0]] = wiring.replace(a[1], counted(lambda parts, n=n: Rule(lambda km: n)))
        else:
            made = 0
            fare = wiring.build(a[0])
            print(fare.of(n) if fare else "nothing", made)


main()
