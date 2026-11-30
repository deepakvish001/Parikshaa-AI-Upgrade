import sys


class Player:
    def __init__(self, name, team, runs):
        self.name = name
        self.team = team
        self.runs = runs


def team_total(players, t):
    total = 0
    for p in players:
        if p.team == t:
            total += p.runs
    return total


# Wrong: never checks for equal totals. With sa == sb it treats team B as the winner
# and prints a name where the answer is TIE.
def winner_line(players, total_a, total_b):
    win = "A" if total_a > total_b else "B"
    best = -1
    for i in range(len(players)):
        if players[i].team == win and (best == -1 or players[i].runs > players[best].runs):
            best = i
    if best == -1:
        return "TIE"
    return players[best].name


data = sys.stdin.read().split()
n = int(data[0])
players = [Player(data[1 + 3 * k], data[2 + 3 * k], int(data[3 + 3 * k])) for k in range(n)]
sa = team_total(players, "A")
sb = team_total(players, "B")
print(sa, sb)
print(winner_line(players, sa, sb))
