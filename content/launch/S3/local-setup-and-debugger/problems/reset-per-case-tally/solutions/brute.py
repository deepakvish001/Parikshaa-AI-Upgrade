import sys

# Plainly correct: a fresh dictionary for every case, then the smallest id among those with
# the highest count.
data = sys.stdin.read().split()
t = int(data[0])
pos = 1
lines = []
for _ in range(t):
    n = int(data[pos])
    votes = [int(x) for x in data[pos + 1:pos + 1 + n]]
    pos += 1 + n
    count = {}
    for v in votes:
        count[v] = count.get(v, 0) + 1
    top = max(count.values())
    winner = min(v for v in count if count[v] == top)
    lines.append(f"{winner} {top}")
print("\n".join(lines))
