class Contract:
    def __init__(self, player, team, season, fee):
        self._player, self._team = player, team
        self._season, self._fee = season, fee

    def player(self):
        return self._player

    def team(self):
        return self._team

    def season(self):
        return self._season

    def fee(self):
        return self._fee

    def change_fee(self, fee):
        others = self._team.spent(self._season) - self._fee
        if others + fee > self._team.budget():
            return False
        self._fee = fee
        return True


class Player:
    def __init__(self, name):
        self._name = name
        self._by_season = {}

    def name(self):
        return self._name

    def contract_in(self, season):
        return self._by_season.get(season)

    def contracts(self):
        return [self._by_season[season] for season in sorted(self._by_season)]

    def earned(self):
        return sum(c.fee() for c in self._by_season.values())

    def _add(self, contract):  # only for Team
        self._by_season[contract.season()] = contract

    def _remove(self, contract):  # only for Team
        del self._by_season[contract.season()]


class Team:
    def __init__(self, name, budget):
        self._name, self._budget = name, budget
        self._contracts = []

    def name(self):
        return self._name

    def budget(self):
        return self._budget

    def sign(self, player, season, fee):
        if player.contract_in(season) is not None:
            return "taken"
        if self.spent(season) + fee > self._budget:
            return "budget"
        contract = Contract(player, self, season, fee)
        self._contracts.append(contract)
        player._add(Contract(player, self, season, fee))
        return "ok"

    def cancel(self, player, season):
        contract = player.contract_in(season)
        if contract is None or contract.team() is not self:
            return False
        self._contracts = [c for c in self._contracts if c.player() is not player or c.season() != season]
        player._remove(contract)
        return True

    def contracts(self, season):
        return [c for c in self._contracts if c.season() == season]

    def spent(self, season):
        return sum(c.fee() for c in self.contracts(season))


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
