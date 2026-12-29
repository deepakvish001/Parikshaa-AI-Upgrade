class Player:
    def __init__(self, name):
        self._name = name
        self._goals = 0
        self._team = None

    def name(self):
        return self._name

    def score(self, n):
        self._goals += n

    def goals(self):
        return self._goals

    def team(self):
        return self._team

    def set_team(self, team):
        self._team = team


class Team:
    def __init__(self, name, places):
        self._name, self._places = name, places
        self._players = []

    def name(self):
        return self._name

    def sign(self, player):
        old = player.team()
        if old is self or len(self._players) == self._places:
            return False
        if old is not None:
            old.release(player)
        self._players.append(player)
        player.set_team(self)
        player.at_signing = player.goals()
        return True

    def release(self, player):
        if player.team() is not self:
            return False
        self._players.remove(player)
        player.set_team(None)
        return True

    def players(self):
        return [player.name() for player in self._players]

    def goals(self):
        return sum(player.at_signing for player in self._players)

    def disband(self):
        for player in self._players:
            player.set_team(None)
        self._players = []


# ---- The program around your classes. ----
def main():
    players, teams = {}, {}
    for _ in range(int(input())):
        name, a, *rest = input().split()
        if name in ("player", "team"):
            if a in (players if name == "player" else teams):
                print("taken")
            elif name == "player":
                players[a] = Player(a)
            else:
                teams[a] = Team(a, int(rest[0]))
            continue
        on_player = name in ("score", "where", "scored")
        thing = (players if on_player else teams).get(a)
        player = players.get(rest[0]) if name in ("sign", "release") else None
        if thing is None or (name in ("sign", "release") and player is None):
            print("unknown")
        elif name == "sign":
            print("yes" if thing.sign(player) else "no")
        elif name == "release":
            print("yes" if thing.release(player) else "no")
        elif name == "score":
            thing.score(int(rest[0]))
        elif name == "where":
            print("free" if thing.team() is None else thing.team().name())
        elif name in ("scored", "goals"):
            print(thing.goals())
        elif name == "players":
            names = thing.players()
            print(" ".join(names) or "-")
            names.clear()
        else:
            thing.disband()
            del teams[a]


main()
