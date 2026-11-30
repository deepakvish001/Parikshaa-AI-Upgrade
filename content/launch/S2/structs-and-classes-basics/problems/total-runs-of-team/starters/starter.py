import sys


class Player:
    def __init__(self, name, team, runs):
        self.name = name
        self.team = team
        self.runs = runs


def team_total(players, t):
    # Return the total runs of all players of team t ("A" or "B").
    # TODO: your code here
    return 0


def winner_line(players, total_a, total_b):
    # Return "TIE" if the totals are equal. Otherwise return the name of the
    # top scorer of the winning team (the first one on a tie).
    # TODO: your code here
    return "TIE"


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    players = []
    for k in range(n):
        players.append(Player(data[1 + 3 * k], data[2 + 3 * k], int(data[3 + 3 * k])))
    sa = team_total(players, "A")
    sb = team_total(players, "B")
    line = winner_line(players, sa, sb)
    sys.stdout.write(str(sa) + " " + str(sb) + "\n" + line + "\n")


main()
