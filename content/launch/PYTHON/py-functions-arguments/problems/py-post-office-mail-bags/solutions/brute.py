import sys

rows = sys.stdin.read().split("\n")
bags = []
for row in rows[1:int(rows[0]) + 1]:
    w = row.split()
    if w[0] == "empty":
        bags.append([])
        continue
    if w[0] == "new":
        bags.append([w[1]])
        k = len(bags) - 1
    else:
        k = int(w[1]) - 1
        bags[k].append(w[2])
    print(" ".join(bags[k]))
for b in bags:
    print(" ".join(b) or "-")
