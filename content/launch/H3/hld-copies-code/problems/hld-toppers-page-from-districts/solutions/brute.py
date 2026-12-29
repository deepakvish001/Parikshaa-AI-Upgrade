q = int(input())
s = int(input())
sizes, rows = [], []
for i in range(s):
    text = input().split()
    text = [] if text == ["-"] else text
    sizes.append(len(text))
    for j, one in enumerate(text):
        rows.append((1000 - int(one.split(":")[1]), i, j, one))
rows.sort()
asked = 0
for _ in range(q - 1 - s):
    k = int(input().split()[1])
    print(" ".join(r[3] for r in rows[asked:asked + k]) or "-")
    asked += k
    # before the last row of the page can be named, each shard must show
    # what it gave to the rows ahead of it, and one row more
    shown = [1] * s
    for r in rows[:asked - 1]:
        shown[r[1]] += 1
    print("moved", sum(min(a, b) for a, b in zip(sizes, shown)))
