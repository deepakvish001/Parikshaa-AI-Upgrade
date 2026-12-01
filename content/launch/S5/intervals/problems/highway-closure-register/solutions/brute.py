import sys

# Brute force: keep every operation so far. After each C or O, cut the road at every end
# point seen so far, decide each cell by the last C or O that covers it, and count the
# closed stretches and their length. A question looks at the cells the same way.
data = sys.stdin.read().split()
q = int(data[0])
pos = 1
hist = []
out = []


def state():
    xs = sorted(set(x for _, l, r in hist for x in (l, r)))
    closed = []
    for j in range(len(xs) - 1):
        a, b = xs[j], xs[j + 1]
        c = False
        for kind, l, r in hist:
            if l <= a and b <= r:
                c = kind == "C"
        closed.append(c)
    blocks = []
    for j, c in enumerate(closed):
        if c:
            if blocks and blocks[-1][1] == xs[j]:
                blocks[-1][1] = xs[j + 1]
            else:
                blocks.append([xs[j], xs[j + 1]])
    return blocks


for _ in range(q):
    kind = data[pos]
    if kind == "Q":
        p = int(data[pos + 1])
        pos += 2
        hit = [b for b in state() if b[0] <= p < b[1]]
        out.append(f"{hit[0][0]} {hit[0][1]}" if hit else "-1")
    else:
        hist.append((kind, int(data[pos + 1]), int(data[pos + 2])))
        pos += 3
        b = state()
        out.append(f"{len(b)} {sum(y - x for x, y in b)}")
print("\n".join(out))
