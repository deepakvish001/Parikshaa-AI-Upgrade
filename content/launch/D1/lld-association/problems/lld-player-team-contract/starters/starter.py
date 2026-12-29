class Contract:
    def __init__(self, player, team, season, fee):
        pass  # TODO

    def player(self):
        return None

    def team(self):
        return None

    def season(self):
        return 0

    def fee(self):
        return 0

    def change_fee(self, fee):
        return False


class Player:
    def __init__(self, name):
        pass

    def name(self):
        return ""

    def contract_in(self, season):
        return None

    def contracts(self):
        return []

    def earned(self):
        return 0


class Team:
    def __init__(self, name, budget):
        pass

    def name(self):
        return ""

    def budget(self):
        return 0

    def sign(self, player, season, fee):
        return ""

    def cancel(self, player, season):
        return False

    def contracts(self, season):
        return []

    def spent(self, season):
        return 0


# ---- The program around your classes. ----
def main():
    teams, players = {}, {}

    def player(name):
        if name not in players:
            players[name] = Player(name)
        return players[name]

    for _ in range(int(input())):
        what, a, *b = input().split()
        if what == "team":
            teams[a] = Team(a, int(b[0]))
            continue
        if what == "sign":
            answer = teams[a].sign(player(b[0]), int(b[1]), int(b[2]))
        elif what == "cancel":
            answer = "yes" if teams[a].cancel(player(b[0]), int(b[1])) else "no"
        elif what == "fee":
            c = player(a).contract_in(int(b[0]))
            answer = "none" if c is None else "yes" if c.change_fee(int(b[1])) else "no"
        elif what == "squad":
            answer = " ".join(f"{c.player().name()}:{c.fee()}" for c in teams[a].contracts(int(b[0]))) or "-"
        elif what == "career":
            answer = " ".join(f"{c.season()}:{c.team().name()}:{c.fee()}" for c in player(a).contracts()) or "-"
        elif what == "spent":
            answer = teams[a].spent(int(b[0]))
        else:
            answer = player(a).earned()
        print(answer)


main()
