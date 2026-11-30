import sys

# Brute force: for each of the three awards, find the best value with one pass, then walk again from the start
# and take the first player who has that value.
data = sys.stdin.read().split()
t = int(data[0])
pos = 1
for _ in range(t):
    n = int(data[pos])
    pos += 1
    rows = []
    for _ in range(n):
        rows.append((data[pos], int(data[pos + 1]), int(data[pos + 2])))
        pos += 3

    def first_with_best(value):
        best = max(value(r) for r in rows)
        for r in rows:
            if value(r) == best:
                return r[0]

    bat = first_with_best(lambda r: r[1])
    if max(r[2] for r in rows) == 0:
        bowl = "NONE"
    else:
        bowl = first_with_best(lambda r: r[2])
    allr = first_with_best(lambda r: r[1] + 20 * r[2])
    print(bat, bowl, allr)
