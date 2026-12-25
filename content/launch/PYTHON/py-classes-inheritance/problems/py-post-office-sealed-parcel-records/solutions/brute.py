import sys
rows = sys.stdin.read().split("\n")
arrived = []
kept = {}
for row in rows[1:int(rows[0]) + 1]:
    p = row.split()
    if p[0] == "ADD":
        key = (int(p[1]), int(p[2]), p[3])
        arrived.append(key)
        if key in kept:
            print("repeat")
        else:
            kept[key] = p[4]
            print("new")
    elif p[0] == "ORDER":
        print(" ".join(k[2] for k in sorted(kept)) if kept else "empty")
    elif p[0] == "FIRST":
        if kept:
            low = sorted(kept)[0]
            print(low[2], kept[low])
        else:
            print("empty")
    else:
        a = arrived[int(p[1]) - 1]
        if p[0] == "CMP":
            b = arrived[int(p[2]) - 1]
            print("same" if a == b else "less" if a < b else "more")
        elif p[0] == "SET":
            print("locked", a[1])
        else:
            print(p[2], a[0])
