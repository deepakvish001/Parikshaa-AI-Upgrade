import sys
from fractions import Fraction

data = sys.stdin.read().split()
pos = 1
for _ in range(int(data[0])):
    n, need_balls, k = int(data[pos]), int(data[pos + 1]), int(data[pos + 2])
    pos += 3
    rows = []
    for i in range(n):
        m, team, name, balls, runs = data[pos:pos + 5]
        rows.append((int(m), team, name, int(balls), int(runs)))
        pos += 5
    printed = False
    for team in sorted(set(r[1] for r in rows)):
        found = []
        for name in set(r[2] for r in rows if r[1] == team):
            balls = runs = team_balls = team_runs = 0
            matches = set()
            for row in rows:
                if row[1] != team:
                    continue
                team_balls += row[3]
                team_runs += row[4]
                if row[2] == name:
                    matches.add(row[0])
                    balls += row[3]
                    runs += row[4]
            mine = Fraction(6 * runs, balls)
            if balls >= need_balls and mine < Fraction(6 * team_runs, team_balls):
                found.append((mine, name, len(matches), balls, runs))
        for mine, name, matches, balls, runs in sorted(found)[:k]:
            print(team, name, matches, balls, runs, "%.2f" % float(mine))
            printed = True
    if not printed:
        print("NONE")
