class RiderRule:
    def cost(self, steps, done):
        raise NotImplementedError


class Log:
    def assigned(self, order, rider):
        raise NotImplementedError


class Nearest(RiderRule):
    def cost(self, steps, done):
        return 0  # TODO


class FewestDone(RiderRule):
    def cost(self, steps, done):
        return 0


class Dispatcher:
    def __init__(self, rule, log):
        pass

    def add_rider(self, rider, x, y):
        return False

    def order(self, id, from_x, from_y, to_x, to_y):
        return ""

    def delivered(self, id):
        return False

    def cancel(self, id):
        return False

    def rest(self, rider):
        return False

    def back(self, rider):
        return False

    def set_rule(self, rule):
        pass

    def status(self, id):
        return ""


# ---- The program around your classes. ----
class Mixed(RiderRule):
    def __init__(self, weight):
        self.weight = weight

    def cost(self, steps, done):
        return steps + self.weight * done


class Diary(Log):
    def __init__(self):
        self.entries = []

    def assigned(self, order, rider):
        self.entries.append(f"{order}>{rider}")


def main():
    diary, out = Diary(), []
    desk = Dispatcher(Nearest(), diary)
    for _ in range(int(input())):
        name, *a = input().split()
        if name == "nearest":
            desk.set_rule(Nearest())
        elif name == "fewest":
            desk.set_rule(FewestDone())
        elif name == "mixed":
            desk.set_rule(Mixed(int(a[0])))
        elif name == "log":
            out.append(" ".join(diary.entries) or "-")
            diary.entries = []
        else:
            call = desk.add_rider if name == "rider" else getattr(desk, name)
            answer = call(a[0], *map(int, a[1:]))
            out.append(answer if isinstance(answer, str) else "yes" if answer else "no")
    print("\n".join(out))


main()
