import sys

rows = sys.stdin.read().split("\n")
cap = []
now = []
for row in rows[1:int(rows[0]) + 1]:
    w = row.split()
    if w[0] == "new" or w[0] == "copy":
        if w[0] == "new":
            cap.append(int(w[1]))
            now.append(int(w[2]))
        else:
            k = int(w[1]) - 1
            cap.append(cap[k])
            now.append(now[k])
        print("tank", len(cap), now[-1])
        continue
    k = int(w[1]) - 1
    if w[0] == "read":
        print(now[k])
        continue
    x = int(w[2])
    if w[0] == "pour":
        total = now[k] + x
        now[k] = cap[k] if total > cap[k] else total
        print(total - now[k], now[k])
    else:
        before = now[k]
        now[k] = before - x if before > x else 0
        print(before - now[k], now[k])
