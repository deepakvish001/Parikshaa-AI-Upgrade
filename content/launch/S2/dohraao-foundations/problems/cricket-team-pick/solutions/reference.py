import sys


class Player:
    def __init__(self, name, runs, wickets):
        self.name = name
        self.runs = runs
        self.wickets = wickets

    def score(self):
        return self.runs + 20 * self.wickets


def pick_team(players):
    # One pass, three bests. Strict > keeps the first player on every tie.
    bat, bowl, allr = None, None, None  # fresh for every test case
    for p in players:
        name, runs, wickets = p.name, p.runs, p.wickets
        score = p.score()
        if bat is None or runs > bat.runs:
            bat = p  # viz: bat
        if wickets > 0 and (bowl is None or wickets > bowl.wickets):
            bowl = p  # viz: bowl
        if allr is None or score > allr.score():
            allr = p  # viz: all
    bowler = bowl.name if bowl is not None else "NONE"
    return bat.name + " " + bowler + " " + allr.name


def main():
    data = sys.stdin.buffer.read().decode().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n = int(data[pos])
        pos += 1
        players = []
        for _ in range(n):
            players.append(Player(data[pos], int(data[pos + 1]), int(data[pos + 2])))
            pos += 3
        line = pick_team(players)
        out.append(line)  # viz: print
    sys.stdout.write("\n".join(out) + "\n")


main()
