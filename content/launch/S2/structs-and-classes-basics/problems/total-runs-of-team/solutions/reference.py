import sys


class Player:
    def __init__(self, name, team, runs):
        self.name = name
        self.team = team
        self.runs = runs


def team_total(players, t):
    # Add the runs of every player of team t.
    total = 0
    for p in players:
        if p.team == t:
            r = p.runs
            total += r  # viz: add
    return total


def winner_line(players, total_a, total_b):
    # Equal totals: no winner. Else the top scorer of the winning team, first one on a tie.
    if total_a == total_b:
        return "TIE"
    win = "A" if total_a > total_b else "B"
    best = -1
    for i in range(len(players)):
        if players[i].team == win:
            r = players[i].runs
            if best == -1 or r > players[best].runs:
                best = i  # viz: move
    return players[best].name


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    players = []
    for k in range(n):
        players.append(Player(data[1 + 3 * k], data[2 + 3 * k], int(data[3 + 3 * k])))
    sa = team_total(players, "A")
    sb = team_total(players, "B")
    line = winner_line(players, sa, sb)
    sys.stdout.write(str(sa) + " " + str(sb) + "\n" + line + "\n")  # viz: print


main()
