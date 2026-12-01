import sys

# Plainly correct dynamic programming over prefixes: best[i] is the fewest blocks for the
# first i codes; try every last block a[j..i-1] and keep it if its codes are distinct.
# O(n^3) with the set check, tiny tests only. Prints 1 optimal split.
data = sys.stdin.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n = int(data[pos])
    a = data[pos + 1:pos + 1 + n]
    pos += 1 + n
    INF = float("inf")
    best = [0] + [INF] * n
    prev = [0] * (n + 1)
    for i in range(1, n + 1):
        for j in range(i):
            block = a[j:i]
            if len(set(block)) == len(block) and best[j] + 1 < best[i]:
                best[i] = best[j] + 1
                prev[i] = j
    lengths = []
    i = n
    while i > 0:
        lengths.append(i - prev[i])
        i = prev[i]
    lengths.reverse()
    out.append(str(len(lengths)))
    out.append(" ".join(map(str, lengths)))
print("\n".join(out))
