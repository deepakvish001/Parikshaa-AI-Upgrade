class Fighter:
    def power(self):
        raise NotImplementedError

    def shield(self):
        raise NotImplementedError


class Ability(Fighter):
    def __init__(self):
        self._inside = None

    def wrap(self, fighter):
        self._inside = fighter

    def inside(self):
        return self._inside

    def power(self):
        return self._inside.power()

    def shield(self):
        return self._inside.shield()


class Strong(Ability):
    def __init__(self, add):
        super().__init__()  # TODO


class Rage(Ability):
    pass


class Player:
    def __init__(self, body):
        pass

    def gain(self, ability):
        return False

    def lose(self, ability):
        return False

    def power(self):
        return 0

    def shield(self):
        return 0


# ---- The program around your classes. ----
class Body(Fighter):
    def __init__(self):
        self.p, self.s = 10, 10

    def power(self):
        return self.p

    def shield(self):
        return self.s


class Cap(Ability):
    def __init__(self, limit):
        super().__init__()
        self.limit = limit

    def power(self):
        return min(self.limit, self.inside().power())


def main():
    bodies = {"a": Body(), "b": Body()}
    players = {who: Player(body) for who, body in bodies.items()}
    abilities = {}
    for _ in range(int(input())):
        name, x, *a = input().split()
        if name == "strong":
            abilities[x] = Strong(int(a[0]))
        elif name == "rage":
            abilities[x] = Rage()
        elif name == "cap":
            abilities[x] = Cap(int(a[0]))
        elif name == "gain":
            print("yes" if players[x].gain(abilities[a[0]]) else "no")
        elif name == "lose":
            print("yes" if players[x].lose(abilities[a[0]]) else "no")
        elif name == "train":
            bodies[x].p += int(a[0])
            bodies[x].s += int(a[1])
        elif name == "at":
            print("free" if abilities[x].inside() is None else abilities[x].power())
        else:
            print(players[x].power() if name == "power" else players[x].shield())


main()
