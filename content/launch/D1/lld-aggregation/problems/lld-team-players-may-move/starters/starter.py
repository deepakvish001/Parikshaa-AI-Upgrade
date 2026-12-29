class Player:
    def __init__(self, name):
        pass  # TODO

    def name(self):
        return ""

    def score(self, n):
        pass

    def goals(self):
        return 0

    def team(self):
        return None


class Team:
    def __init__(self, name, places):
        pass

    def name(self):
        return ""

    def sign(self, player):
        return False

    def release(self, player):
        return False

    def players(self):
        return []

    def goals(self):
        return 0

    def disband(self):
        pass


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
