import sys

# Correct but too slow: for every small piece between two neighbouring cut points it looks at ALL offers.
# With 3 * 10^4 offers there are up to 6 * 10^4 pieces: about 1.8 * 10^9 checks.
data = sys.stdin.buffer.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    length, n = int(data[pos]), int(data[pos + 1])
    pos += 2
    offers = []
    for _ in range(n):
        offers.append((int(data[pos]), int(data[pos + 1]), int(data[pos + 2])))
        pos += 3
    cuts = sorted(set([0, length] + [o[0] for o in offers] + [o[1] for o in offers]))
    total = 0
    for a, b in zip(cuts, cuts[1:]):
        costs = [c for l, r, c in offers if l <= a and b <= r]
        if not costs:
            total = -1
            break
        total += min(costs) * (b - a)
    out.append(str(total))
print("\n".join(out))
