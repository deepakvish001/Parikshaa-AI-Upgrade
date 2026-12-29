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


class Room:
    def __init__(self, name):
        self.name = name
        self.doors = []
        self.foes = []


class Player:
    def __init__(self, room):
        self.room = room
        self.health = 20
        self.bag = []


class Game(GameView):
    def __init__(self, start, pockets, size):
        self.rooms = {start: Room(start)}
        self.player = Player(self.rooms[start])

    def add_room(self, name):
        if name in self.rooms:
            return False
        self.rooms[name] = Room(name)
        return True

    def link(self, a, b):
        if a not in self.rooms or b not in self.rooms or a == b or b in self.rooms[a].doors:
            return False
        self.rooms[a].doors.append(b)
        self.rooms[b].doors.append(a)
        return True

    def add_foe(self, room, power):
        if room not in self.rooms:
            return False
        self.rooms[room].foes.append(power)
        return True

    def walk(self, room):
        if self.player.health == 0 or room not in self.player.room.doors:
            return False
        self.player.room = self.rooms[room]
        return True

    def pick(self, item, count):
        self.player.bag.extend([item] * count)
        return count

    def drop(self, item):
        if item not in self.player.bag:
            return False
        self.player.bag.remove(item)
        return True

    def fight(self):
        if self.player.health == 0 or not self.player.room.foes:
            return False
        power = self.player.room.foes.pop(0)
        if not self.drop("shield"):
            self.player.health = max(0, self.player.health - power)
        return True

    # TODO
    def place(self):
        return ""

    def health(self):
        return 0

    def foes(self):
        return 0

    def exits(self):
        return []

    def items(self):
        return []

    def carried(self, item):
        return 0

    def free_pockets(self):
        return 0


class Screen:
    def __init__(self, view):
        self.game = view

    def top(self):
        if not isinstance(self.game, Game):
            return "?"
        player = self.game.player
        return f"{player.room.name} {player.health} hp {len(player.room.foes)} foes"

    def bag(self):
        if not isinstance(self.game, Game):
            return "?"
        pieces = self.game.player.bag
        parts = [f"{item} {pieces.count(item)}" for item in sorted(set(pieces))]
        return ", ".join(parts + ["free 0"])

    def doors(self):
        if not isinstance(self.game, Game):
            return "?"
        return " ".join(sorted(self.game.player.room.doors)) or "-"

    def advice(self):
        if not isinstance(self.game, Game):
            return "?"
        player = self.game.player
        if player.health == 0:
            return "over"
        if not player.room.foes:
            return "safe"
        if "shield" in player.bag:
            return "fight"
        return "leave" if player.room.doors else "trapped"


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
