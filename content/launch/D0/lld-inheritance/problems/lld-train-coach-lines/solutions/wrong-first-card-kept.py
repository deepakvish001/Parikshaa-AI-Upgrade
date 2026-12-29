class Coach:
    def __init__(self, name, seats):
        self._name = name
        self._seats = seats

    def seats(self):
        return self._seats

    def describe(self):
        return [f"seats:{self._seats}"]

    def card(self):
        if not hasattr(self, "_card"):
            lines = self.describe()
            self._card = " ".join([self._name, str(len(lines)), *lines])
        return self._card

    def change(self, key, value):
        if key != "seats" or not 1 <= value <= 100:
            return False
        self._seats = value
        return True


class SleeperCoach(Coach):
    def __init__(self, name, seats, berths):
        super().__init__(name, seats)
        self._berths = berths

    def describe(self):
        return super().describe() + [f"berths:{self._berths}"]

    def change(self, key, value):
        if key == "berths":
            if not 1 <= value <= self.seats():
                return False
            self._berths = value
            return True
        if key == "seats" and value < self._berths:
            return False
        return super().change(key, value)


class AcCoach(SleeperCoach):
    def __init__(self, name, seats, berths, degrees):
        super().__init__(name, seats, berths)
        self._degrees = degrees

    def describe(self):
        return super().describe() + [f"degrees:{self._degrees}"]

    def change(self, key, value):
        if key != "degrees":
            return super().change(key, value)
        if not 16 <= value <= 30:
            return False
        self._degrees = value
        return True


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
