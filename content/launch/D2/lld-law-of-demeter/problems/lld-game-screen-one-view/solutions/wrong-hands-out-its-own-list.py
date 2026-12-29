class GameView:
    def place(self):
        raise NotImplementedError

    def health(self):
        raise NotImplementedError

    def foes(self):
        raise NotImplementedError

    def exits(self):
        raise NotImplementedError

    def items(self):
        raise NotImplementedError

    def carried(self, item):
        raise NotImplementedError

    def free_pockets(self):
        raise NotImplementedError


class Bag:
    def __init__(self, pockets, size):
        self._pockets, self._size = pockets, size
        self._counts = {}

    def count(self, item):
        return self._counts.get(item, 0)

    def kinds(self):
        return sorted(self._counts)

    def free(self):
        return self._pockets - sum(-(-n // self._size) for n in self._counts.values())

    def add(self, item, count):
        space = self.free() * self._size + -self.count(item) % self._size
        fit = min(count, space)
        if fit > 0:
            self._counts[item] = self.count(item) + fit
        return fit

    def remove_one(self, item):
        if item not in self._counts:
            return False
        self._counts[item] -= 1
        if self._counts[item] == 0:
            del self._counts[item]
        return True


class Room:
    def __init__(self, name):
        self.name = name
        self.doors = set()
        self.foes = []
        self.sorted_doors = []


class Game(GameView):
    def __init__(self, start, pockets, size):
        self._rooms = {start: Room(start)}
        self._here = self._rooms[start]
        self._health = 20
        self._bag = Bag(pockets, size)

    def add_room(self, name):
        if name in self._rooms:
            return False
        self._rooms[name] = Room(name)
        return True

    def link(self, a, b):
        if a not in self._rooms or b not in self._rooms or a == b or b in self._rooms[a].doors:
            return False
        self._rooms[a].doors.add(b)
        self._rooms[b].doors.add(a)
        for name in (a, b):
            self._rooms[name].sorted_doors.append(b if name == a else a)
            self._rooms[name].sorted_doors.sort()
        return True

    def add_foe(self, room, power):
        if room not in self._rooms:
            return False
        self._rooms[room].foes.append(power)
        return True

    def walk(self, room):
        if self._health == 0 or room not in self._here.doors:
            return False
        self._here = self._rooms[room]
        return True

    def pick(self, item, count):
        return self._bag.add(item, count) if self._health > 0 else 0

    def drop(self, item):
        return self._bag.remove_one(item)

    def fight(self):
        if self._health == 0 or not self._here.foes:
            return False
        power = self._here.foes.pop(0)
        if not self._bag.remove_one("shield"):
            self._health = max(0, self._health - power)
        return True

    def place(self):
        return self._here.name

    def health(self):
        return self._health

    def foes(self):
        return len(self._here.foes)

    def exits(self):
        return self._here.sorted_doors

    def items(self):
        return self._bag.kinds()

    def carried(self, item):
        return self._bag.count(item)

    def free_pockets(self):
        return self._bag.free()


class Screen:
    def __init__(self, view):
        self._view = view

    def top(self):
        return f"{self._view.place()} {self._view.health()} hp {self._view.foes()} foes"

    def bag(self):
        parts = [f"{item} {self._view.carried(item)}" for item in self._view.items()]
        return ", ".join(parts + [f"free {self._view.free_pockets()}"])

    def doors(self):
        return " ".join(self._view.exits()) or "-"

    def advice(self):
        if self._view.health() == 0:
            return "over"
        if self._view.foes() == 0:
            return "safe"
        if self._view.carried("shield") > 0:
            return "fight"
        return "leave" if self._view.exits() else "trapped"


# ---- The program around your classes. ----
class Recording(GameView):
    def __init__(self, row):
        self.row = row

    def place(self):
        return self.row[0]

    def health(self):
        return int(self.row[1])

    def foes(self):
        return int(self.row[2])

    def free_pockets(self):
        return int(self.row[3])

    def exits(self):
        return [self.row[4]]

    def items(self):
        return [self.row[5]]

    def carried(self, item):
        return int(self.row[6]) if item == self.row[5] else 0


def show(screen):
    print(screen.top(), screen.bag(), screen.doors(), screen.advice(), sep="\n")


def main():
    games, game, screen = [], None, None
    for _ in range(int(input())):
        name, *a = input().split()
        if name == "game":
            game = Game(a[0], int(a[1]), int(a[2]))
            screen = Screen(game)
            games.append((game, screen))
        elif name == "turn":
            game, screen = games[int(a[0]) - 1]
        elif name == "show":
            show(screen)
        elif name == "demo":
            show(Screen(Recording(a)))
        elif name == "spoil":
            for given in (game.exits(), game.items()):
                if given:
                    given.clear()
        elif name == "pick":
            print(game.pick(a[0], int(a[1])))
        else:
            if name == "room":
                done = game.add_room(a[0])
            elif name == "link":
                done = game.link(a[0], a[1])
            elif name == "foe":
                done = game.add_foe(a[0], int(a[1]))
            elif name == "walk":
                done = game.walk(a[0])
            else:
                done = game.drop(a[0]) if name == "drop" else game.fight()
            print("yes" if done else "no")


main()
