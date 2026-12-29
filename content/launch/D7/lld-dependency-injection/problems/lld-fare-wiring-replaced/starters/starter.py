# A fare has of(km). A maker is a function: maker(parts) returns a new fare, and parts has get(name).
# A wrapper is a function: wrapper(fare) returns a fare around it.
class Wiring:
    def provide(self, name, maker):
        pass  # TODO

    def wrap(self, name, wrapper):
        pass

    def replace(self, name, maker):
        return Wiring()

    def build(self, name):
        return None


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
