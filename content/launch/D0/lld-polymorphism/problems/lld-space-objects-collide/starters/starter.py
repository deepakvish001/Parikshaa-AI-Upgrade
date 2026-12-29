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


class Rock(SpaceObject):
    def __init__(self, size):
        pass  # TODO

    def life(self):
        return 0

    def lose(self, amount):
        pass

    def meet(self, other):
        return ""

    def meet_rock(self, rock):
        return ""

    def meet_ship(self, ship):
        return ""

    def meet_mine(self, mine):
        return ""


class Ship(SpaceObject):
    def __init__(self, shield):
        pass

    def life(self):
        return 0

    def lose(self, amount):
        pass

    def meet(self, other):
        return ""

    def meet_rock(self, rock):
        return ""

    def meet_ship(self, ship):
        return ""

    def meet_mine(self, mine):
        return ""


class Mine(SpaceObject):
    def __init__(self, power):
        pass

    def life(self):
        return 0

    def lose(self, amount):
        pass

    def meet(self, other):
        return ""

    def meet_rock(self, rock):
        return ""

    def meet_ship(self, ship):
        return ""

    def meet_mine(self, mine):
        return ""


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
