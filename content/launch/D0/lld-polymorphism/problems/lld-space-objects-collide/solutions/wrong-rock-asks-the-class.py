class SpaceObject:
    def life(self):
        raise NotImplementedError

    def lose(self, amount):
        raise NotImplementedError

    def meet(self, other):
        raise NotImplementedError

    def meet_rock(self, rock):
        raise NotImplementedError

    def meet_ship(self, ship):
        raise NotImplementedError

    def meet_mine(self, mine):
        raise NotImplementedError


class Body(SpaceObject):
    """What rock, ship and mine have in common: a life that ends at 0."""

    def __init__(self, life):
        self._life = life

    def life(self):
        return self._life

    def lose(self, amount):
        self._life = max(0, self._life - amount)


class Rock(Body):
    def meet(self, other):
        if isinstance(other, Rock):
            return self.meet_rock(other)
        if isinstance(other, Ship):
            return self.meet_ship(other)
        if isinstance(other, Mine):
            return self.meet_mine(other)
        return "drift"

    def meet_rock(self, rock):
        mine, theirs = self.life(), rock.life()
        self.lose(theirs)
        rock.lose(mine)
        return "crash"

    def meet_ship(self, ship):
        ship.lose(self.life())
        self.lose(self.life())
        return "hit"

    def meet_mine(self, mine):
        self.lose(mine.life())
        mine.lose(mine.life())
        return "blast"


class Ship(Body):
    def meet(self, other):
        return other.meet_ship(self)

    def meet_rock(self, rock):
        return rock.meet_ship(self)

    def meet_ship(self, ship):
        self.lose(1)
        ship.lose(1)
        return "bump"

    def meet_mine(self, mine):
        self.lose(2 * mine.life())
        mine.lose(mine.life())
        return "boom"


class Mine(Body):
    def meet(self, other):
        return other.meet_mine(self)

    def meet_rock(self, rock):
        return rock.meet_mine(self)

    def meet_ship(self, ship):
        return ship.meet_mine(self)

    def meet_mine(self, mine):
        return "drift"


# ---- The program around your classes. ----
class Cloud(SpaceObject):
    def life(self):
        return 1

    def lose(self, amount):
        pass

    def meet(self, other):
        other.lose(1)
        return "fog"

    def meet_rock(self, rock):
        rock.lose(2)
        return "soak"

    def meet_ship(self, ship):
        return "hide"

    def meet_mine(self, mine):
        mine.lose(mine.life())
        return "fizzle"


def main():
    kinds = {"rock": Rock, "ship": Ship, "mine": Mine}
    space = {}
    for _ in range(int(input())):
        name, a, *rest = input().split()
        if name == "cloud":
            space[a] = Cloud()
        elif name in kinds:
            space[a] = kinds[name](int(rest[0]))
        elif name == "life":
            print(space[a].life())
        else:
            x, y = space[a], space[rest[0]]
            print(x.meet(y), x.life(), y.life()) if x.life() > 0 and y.life() > 0 else print("gone")


main()
