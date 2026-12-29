class Drink:
    def prepare(self, cups):
        return []  # TODO

    def brew(self, cups):
        raise NotImplementedError

    def finish(self, cups):
        raise NotImplementedError


class Tea(Drink):
    def brew(self, cups):
        return ""

    def finish(self, cups):
        return ""


class Coffee(Drink):
    def brew(self, cups):
        return ""

    def finish(self, cups):
        return ""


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
