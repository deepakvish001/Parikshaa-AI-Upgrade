class Coach:
    def __init__(self, name, seats):
        pass  # TODO

    def describe(self):
        return []

    def card(self):
        return ""

    def change(self, key, value):
        return False


class SleeperCoach(Coach):
    def __init__(self, name, seats, berths):
        pass

    def describe(self):
        return []

    def change(self, key, value):
        return False


class AcCoach(SleeperCoach):
    def __init__(self, name, seats, berths, degrees):
        pass

    def describe(self):
        return []

    def change(self, key, value):
        return False


# ---- The program around your classes. ----
class RoyalCoach(AcCoach):
    def __init__(self, name, seats, berths, degrees, lamps):
        super().__init__(name, seats, berths, degrees)
        self.lamps = lamps

    def describe(self):
        return super().describe() + [f"lamps:{self.lamps}"]

    def change(self, key, value):
        if key != "lamps":
            return super().change(key, value)
        if 1 <= value <= 9:
            self.lamps = value
            return True
        return False


def main():
    kinds = {"coach": Coach, "sleeper": SleeperCoach, "ac": AcCoach, "royal": RoyalCoach}
    train = {}
    for _ in range(int(input())):
        word, name, *rest = input().split()
        if word in kinds:
            train[name] = kinds[word](name, *[int(x) for x in rest])
        elif word == "change":
            print("yes" if train[name].change(rest[0], int(rest[1])) else "no")
        elif word == "card":
            print(train[name].card())
        else:
            got = train[name].describe()
            print(*got)
            got.clear()


main()
