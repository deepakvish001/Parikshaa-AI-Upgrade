class Table:
    def __init__(self):
        self._points = {}

    def add(self, team, points):
        self._points[team] = self.points(team) + points

    def points(self, team):
        return self._points.get(team, 0)


class MatchDay:
    def __init__(self, table):
        self._table = table

    def play(self, home, away, goals):
        result = self._decide(home, away, goals)
        self.announce(result)
        return result

    def _decide(self, home, away, goals):
        if not self.may_start(home, away):
            return "called-off"
        h = a = 0
        for i in range(0, len(goals), 2):
            if not self.may_go_on(i // 2 + 1, h, a):
                return "abandoned"
            h += goals[i]
            a += goals[i + 1]
        if not self.accepts(h, a):
            return "replay"
        if h == a:
            self._table.add(home, 1)
            self._table.add(away, 1)
        else:
            self._table.add(home if h > a else away, self.win_points())
        return f"{h}-{a}"

    def win_points(self):
        raise NotImplementedError

    def may_start(self, home, away):
        return True

    def may_go_on(self, part, home_goals, away_goals):
        return True

    def accepts(self, home_goals, away_goals):
        return True

    def announce(self, result):
        pass


class LeagueDay(MatchDay):
    def win_points(self):
        return 3


class KnockoutDay(MatchDay):
    def win_points(self):
        return 1

    def play(self, home, away, goals):
        if sum(goals[::2]) == sum(goals[1::2]):
            return "replay"
        return super().play(home, away, goals)


# ---- The program around your classes. ----
told = []


class LimitDay(LeagueDay):
    def __init__(self, table, parts, gap):
        super().__init__(table)
        self.parts, self.gap = parts, gap

    def may_go_on(self, part, home_goals, away_goals):
        return part <= self.parts and abs(home_goals - away_goals) < self.gap

    def announce(self, result):
        told.append(result)


class GateDay(KnockoutDay):
    def __init__(self, table, team):
        super().__init__(table)
        self.team = team

    def may_start(self, home, away):
        return self.team not in (home, away)

    def announce(self, result):
        told.append(result)


def main():
    table = Table()
    day = LeagueDay(table)
    for _ in range(int(input())):
        name, *a = input().split()
        if name == "play":
            print(day.play(a[0], a[1], [int(x) for x in a[3:]]))
        elif name == "points":
            print(table.points(a[0]))
        elif name == "told":
            print(" ".join(told) or "-")
            told.clear()
        elif a[0] == "league":
            day = LeagueDay(table)
        elif a[0] == "knockout":
            day = KnockoutDay(table)
        elif a[0] == "limit":
            day = LimitDay(table, int(a[1]), int(a[2]))
        else:
            day = GateDay(table, a[1])


main()
