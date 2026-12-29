class Drink:
    def prepare(self, cups):
        if cups == 0:
            return []
        if not hasattr(self, "steps"):
            self.steps = []
        self.steps += [f"boil-{cups}", self.brew(cups), f"pour-{cups}", self.finish(cups)]
        return self.steps

    def brew(self, cups):
        raise NotImplementedError

    def finish(self, cups):
        raise NotImplementedError


class Tea(Drink):
    def brew(self, cups):
        return f"leaves-{2 * cups}"

    def finish(self, cups):
        return f"milk-{cups}"


class Coffee(Drink):
    def brew(self, cups):
        return f"powder-{cups}"

    def finish(self, cups):
        return f"sugar-{3 * cups}"


# ---- The program around your classes. ----
class Sharbat(Drink):
    def __init__(self):
        self.calls = 0

    def brew(self, cups):
        self.calls += 1
        return f"crush-{self.calls}"

    def finish(self, cups):
        self.calls += 1
        return f"ice-{self.calls}"


def main():
    drinks = {"tea": Tea(), "coffee": Coffee(), "sharbat": Sharbat()}
    for _ in range(int(input())):
        kind, cups = input().split()
        steps = drinks[kind].prepare(int(cups))
        print(" ".join(steps) or "-")
        steps.append("served")


main()
