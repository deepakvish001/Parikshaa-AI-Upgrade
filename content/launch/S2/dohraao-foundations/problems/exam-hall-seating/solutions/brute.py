import sys

# Brute force: for every row, try every pair of seats (a, b) with a < b and count those that are next to each other and both taken.
data = sys.stdin.read().split()
r, c = int(data[0]), int(data[1])
hall = data[2:2 + r]
counts = []
for i in range(r):
    p = 0
    for a in range(c):
        for b in range(a + 1, c):
            if b - a == 1 and hall[i][a] == "S" and hall[i][b] == "S":
                p += 1
    counts.append(p)
best = max(counts)
print(sum(counts), counts.index(best) + 1)
