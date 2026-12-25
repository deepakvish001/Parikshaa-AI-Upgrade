import sys

data = sys.stdin.read().split()
pos = 1
for _ in range(int(data[0])):
    n, m = int(data[pos]), int(data[pos + 1])
    pos += 2
    rows = []
    for i in range(n):
        team, runs = data[pos], data[pos + 2]
        pos += 3
        rows.append(("NOTEAM" if team == "-" else team, runs))
    result = []
    for name in set(team for team, runs in rows):
        picked = batted = total = 0
        for team, runs in rows:
            if team == name:
                picked += 1
                if runs != "NA":
                    batted += 1
                    total += int(runs)
        if batted >= m:
            result.append((-total, name, picked, batted))
    for total, name, picked, batted in sorted(result):
        print(name, picked, batted, -total)
    if not result:
        print("NONE")
