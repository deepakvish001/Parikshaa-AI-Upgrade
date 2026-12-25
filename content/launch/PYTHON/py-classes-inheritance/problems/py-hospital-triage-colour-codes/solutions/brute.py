import sys
rows = sys.stdin.read().split("\n")
names = ["RED", "YELLOW", "GREEN", "BLUE"]
count = [0, 0, 0, 0]
for row in rows[1:int(rows[0]) + 1]:
    p = row.split()
    if p[0] == "BOARD":
        print(" ".join(names[i] + "=" + str(count[i]) for i in range(4)))
        continue
    if p[0] == "CODE":
        i = int(p[1]) - 1
        if i < 0 or i > 3:
            i = -1
    else:
        word = "RED" if p[1] == "CRITICAL" else p[1]
        i = names.index(word) if word in names else -1
    if i < 0:
        print("unknown")
        continue
    if p[0] == "UP" and i > 0:
        i -= 1
    if p[0] == "ADMIT":
        count[i] += 1
    print(names[i], i + 1)
