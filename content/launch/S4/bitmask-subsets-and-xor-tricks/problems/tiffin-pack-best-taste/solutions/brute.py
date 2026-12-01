import sys

# Plainly correct: for every capacity, try all 2^n packs, add up each pack bit by bit,
# and keep the best taste among the packs that fit.
data = sys.stdin.read().split()
n, q = int(data[0]), int(data[1])
w = [int(data[2 + 2 * i]) for i in range(n)]
t = [int(data[3 + 2 * i]) for i in range(n)]
out = []
for k in range(q):
    cap = int(data[2 + 2 * n + k])
    best = 0
    for mask in range(1 << n):
        sw = st = 0
        for i in range(n):
            if mask >> i & 1:
                sw += w[i]
                st += t[i]
        if sw <= cap and st > best:
            best = st
    out.append(best)
print("\n".join(map(str, out)))
