import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, m, n, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]


def mean(tail, top, k):
    return top - sum(gap * f ** k for gap, f in tail)


for _ in range(t):
    size = m if kind in ("full", "rare") else rng.randint(1, m)
    span = {"tie": 2, "full": 1000, "rare": 1000}.get(kind, 9)
    rewards = [rng.randint(-span, span) for _ in range(size)]
    most = 100000 if kind == "full" else 9
    weights = [rng.randint(0 if kind != "tie" else 1, most) for _ in range(size)]
    if kind == "zero":
        for i in range(size):
            if rewards[i] == max(rewards) and rng.random() < 0.8:
                weights[i] = 0
    if kind == "rare":
        weights = [rng.randint(500, 2000) for _ in range(size)]
        rewards = [min(r, 900) for r in rewards]
        at = rng.randrange(size)
        rewards[at] = 1000
        weights[at] = 1 + size // 20
    if sum(weights) == 0:
        weights[rng.randrange(size)] = 1
    total = sum(weights)
    by = {}
    for r, w in zip(rewards, weights):
        if w:
            by[r] = by.get(r, 0) + w
    keys = sorted(by)
    tail, run = [], 0
    for a, b in zip(keys, keys[1:]):
        run += by[a]
        tail.append((b - a, run / total))
    top = keys[-1]
    mark = None
    for _ in range(20):
        what = rng.random()
        if what < 0.15 and kind != "rare":
            if len(keys) > 1:
                mark = "%d" % top
                break
            mark = "%d" % (top + 1)
            break
        k = rng.randint(1, 60000 if kind == "rare" else 3000 if kind == "full" else 8)
        a = mean(tail, top, k) if k else top - 1
        b = mean(tail, top, k + 1)
        text = "%.4f" % ((a + b) / 2)
        v = float(text)
        if a + 0.000002 < v < b - 0.000002:
            mark = text
            break
    if mark is None:
        mark = "%.4f" % (keys[0] - 0.5)
    out.append("%d %d %s" % (size, n if kind in ("full", "rare") else rng.randint(1, n), mark))
    out.append(" ".join(map(str, rewards)))
    out.append(" ".join(map(str, weights)))
print("\n".join(out))
