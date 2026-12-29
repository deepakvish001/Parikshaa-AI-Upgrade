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
        self._name = name
        self._table = table
        self._news = []

    def name(self):
        return self._name

    def tell(self, news):
        self._news.append(news)

    def news(self):
        fresh, self._news = self._news, []
        return fresh

    def sit(self):
        return self._table.sit(self)

    def ready(self):
        return self._table.ready(self._name)

    def play(self, points):
        return self._table.play(self._name, points)

    def leave(self):
        return self._table.leave(self._name)


class Lobby(Table):
    def __init__(self, seats, target):
        self._seats = seats
        self._target = target
        self._guests = []
        self._ready = set()
        self._scores = {}
        self._turn = ""

    def sit(self, guest):
        if guest.name() in self.seated():
            return "again"
        if self._turn:
            return "playing"
        if len(self._guests) == self._seats:
            return "full"
        self._tell_all("joined:" + guest.name())
        self._guests.append(guest)
        return "sat"

    def ready(self, name):
        if name not in self.seated():
            return "unknown"
        if self._turn:
            return "playing"
        if name in self._ready:
            return "again"
        self._ready.add(name)
        return "started" if self._start_if_all_ready() else "ready"

    def play(self, name, points):
        if name not in self.seated():
            return "unknown"
        if not self._turn:
            return "not-playing"
        if name != self._turn:
            return "not-your-turn"
        self._scores[name] = self.score(name) + points
        if self._scores[name] >= self._target:
            self._end(name)
            return "won"
        self._give_turn(self._next_after(name))
        return "played"

    def leave(self, name):
        if name not in self.seated():
            return "unknown"
        following = self._next_after(name)
        self._guests = [g for g in self._guests if g.name() != name]
        self._ready.discard(name)
        self._scores.pop(name, None)
        self._tell_all("left:" + name)
        if not self._turn:
            self._start_if_all_ready()
        elif len(self._guests) == 1:
            self._end(following)
        elif self._turn == name:
            self._give_turn(following)
        return "left"

    def seated(self):
        return [g.name() for g in self._guests]

    def turn(self):
        return self._turn

    def score(self, name):
        return self._scores.get(name, 0)

    def _start_if_all_ready(self):
        if len(self._guests) < 2 or len(self._ready) < len(self._guests):
            return False
        self._tell_all("start")
        self._give_turn(self._guests[0].name())
        return True

    def _end(self, winner):
        self._turn = ""
        self._ready.clear()
        self._scores.clear()
        self._tell_all("won:" + winner)

    def _next_after(self, name):
        names = self.seated()
        return names[(names.index(name) + 1) % len(names)]

    def _give_turn(self, name):
        self._turn = name
        for guest in self._guests:
            if guest.name() == name:
                return guest.tell("turn")

    def _tell_all(self, news):
        for guest in self._guests:
            guest.tell(news)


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
