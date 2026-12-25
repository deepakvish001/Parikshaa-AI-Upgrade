import sys

data = sys.stdin.read().split()
pos = 1
for _ in range(int(data[0])):
    n, need_total, k = int(data[pos]), int(data[pos + 1]), int(data[pos + 2])
    pos += 3
    rows = []
    for i in range(n):
        rows.append((int(data[pos]), data[pos + 1], data[pos + 2], int(data[pos + 3])))
        pos += 4
    printed = False
    for squad in sorted(set((r[0], r[1]) for r in rows)):
        runs_of = {}
        for season, team, player, runs in rows:
            if (season, team) == squad:
                runs_of[player] = runs_of.get(player, 0) + runs
        total = sum(runs_of.values())
        if total < need_total:
            continue
        ranked = sorted(runs_of, key=lambda p: (-runs_of[p], p))
        for player in ranked[:k]:
            print(squad[0], squad[1], player, runs_of[player], "%.2f" % (100 * runs_of[player] / total))
            printed = True
    if not printed:
        print("NONE")
