import sys

# WRONG: a greedy that fits the samples: walk the gifts in the given order and take every gift
# that still fits. An expensive gift early in the list can eat the budget of several cheap ones.
data = sys.stdin.buffer.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n, B = int(data[pos]), int(data[pos + 1])
    p = [int(x) for x in data[pos + 2:pos + 2 + n]]
    pos += 2 + n
    total = 0
    chosen = []
    for i in range(n):
        if total + p[i] <= B:
            total += p[i]
            chosen.append(i + 1)
    out.append(" ".join(map(str, [len(chosen)] + chosen)))
sys.stdout.write("\n".join(out) + "\n")
