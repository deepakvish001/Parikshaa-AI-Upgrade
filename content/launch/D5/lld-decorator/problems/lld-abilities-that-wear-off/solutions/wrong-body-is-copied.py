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
        super().__init__()
        self._add = add

    def power(self):
        return self.inside().power() + self._add


class Rage(Ability):
    def power(self):
        return 2 * self.inside().power()

    def shield(self):
        return self.inside().shield() // 2


class Player:
    def __init__(self, body):
        copy = type(body)()
        copy.p, copy.s = body.power(), body.shield()
        self._chain = [copy]

    def gain(self, ability):
        if ability.inside() is not None:
            return False
        ability.wrap(self._chain[-1])
        self._chain.append(ability)
        return True

    def lose(self, ability):
        if ability not in self._chain:
            return False
        i = self._chain.index(ability)
        self._chain.pop(i)
        if i < len(self._chain):
            self._chain[i].wrap(self._chain[i - 1])
        ability.wrap(None)
        return True

    def power(self):
        return self._chain[-1].power()

    def shield(self):
        return self._chain[-1].shield()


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
