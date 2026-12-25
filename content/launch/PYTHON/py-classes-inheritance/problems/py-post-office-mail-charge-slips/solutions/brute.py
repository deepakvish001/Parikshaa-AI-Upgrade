import sys
rows = sys.stdin.read().split("\n")
for row in rows[1:int(rows[0]) + 1]:
    p = row.split()
    if p[0] in ("BASE", "NOKIND", "NOCHARGE"):
        print("refused")
        continue
    x, extra = int(p[1]), 17 * int(p[2])
    if p[0] == "F":
        print("Franked", x + extra)
    elif p[0] == "L":
        steps = 0
        while steps * 20 < x:
            steps += 1
        print("Letter", 5 * steps + extra)
    else:
        money, covered = 40, 500
        while covered < x:
            covered += 500
            money += 10
        print("Parcel", money + extra)
