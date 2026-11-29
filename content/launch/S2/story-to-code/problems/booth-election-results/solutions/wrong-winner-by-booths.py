import sys

# Wrong: picks the overall winner by the number of booths won, not by the total votes.
data = sys.stdin.read().split()
b, m = int(data[0]), int(data[1])
won = [0] * m
pos = 2
for _ in range(b):
    row = [int(x) for x in data[pos:pos + m]]
    pos += m
    best = 0
    for j in range(1, m):
        if row[j] > row[best]:
            best = j
    won[best] += 1
winner = 0
for j in range(1, m):
    if won[j] > won[winner]:
        winner = j
print(winner + 1)
print(" ".join(map(str, won)))
