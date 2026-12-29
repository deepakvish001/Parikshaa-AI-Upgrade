class Guest:
    def name(self):
        raise NotImplementedError

    def tell(self, news):
        raise NotImplementedError


class Table:
    def sit(self, guest):
        raise NotImplementedError

    def ready(self, name):
        raise NotImplementedError

    def play(self, name, points):
        raise NotImplementedError

    def leave(self, name):
        raise NotImplementedError


class Player(Guest):
    def __init__(self, name, table):
        pass  # TODO

    def name(self):
        return ""

    def tell(self, news):
        pass

    def news(self):
        return []

    def sit(self):
        return ""

    def ready(self):
        return ""

    def play(self, points):
        return ""

    def leave(self):
        return ""


class Lobby(Table):
    def __init__(self, seats, target):
        pass

    def sit(self, guest):
        return ""

    def ready(self, name):
        return ""

    def play(self, name, points):
        return ""

    def leave(self, name):
        return ""

    def seated(self):
        return []

    def turn(self):
        return ""

    def score(self, name):
        return 0


# ---- The program around your classes. ----
class Robot(Guest):
    def __init__(self, name, table, points):
        self._name, self.table, self.points = name, table, points

    def name(self):
        return self._name

    def tell(self, news):
        if news == "turn":
            print(self._name, "plays", self.points)
            self.table.play(self._name, self.points)

    def sit(self):
        return self.table.sit(self)

    def ready(self):
        return self.table.ready(self._name)

    def leave(self):
        return self.table.leave(self._name)


def main():
    lobbies, guests = {}, {}
    for _ in range(int(input())):
        c, name, *a = input().split()
        if c == "lobby":
            lobbies[name] = Lobby(int(a[0]), int(a[1]))
        elif c == "guest":
            guests[name] = Player(name, lobbies[a[0]])
        elif c == "robot":
            guests[name] = Robot(name, lobbies[a[0]], int(a[1]))
        elif c == "play":
            print(guests[name].play(int(a[0])))
        elif c == "news":
            print(" ".join(guests[name].news()) or "-")
        elif c == "table":
            lobby = lobbies[name]
            names = lobby.seated()
            row = " ".join(f"{n}:{lobby.score(n)}" for n in names)
            names.clear()
            print(row or "-", "|", lobby.turn() or "-")
        else:
            g = guests[name]
            print(g.sit() if c == "sit" else g.ready() if c == "ready" else g.leave())


main()
