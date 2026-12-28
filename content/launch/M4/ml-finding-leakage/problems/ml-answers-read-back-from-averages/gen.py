import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, areas, kind = A[0], A[1], A[2], A[3], A[4]
out = [str(t)]
for _ in range(t):
    full = kind in ("full", "giant", "onelone")
    a = n if full else rng.randint(1, n)
    names = rng.sample(range(1, 10 ** 9), areas) if full else rng.sample(range(1, 4 * areas), areas)
    if kind == "pairs":
        a = max(2, a - a % 2)
        names = rng.sample(range(1, 10 ** 9), a // 2)
        area = names * 2
    elif kind == "giant":
        area = [names[0] if rng.random() < 0.9 else rng.choice(names) for _ in range(a)]
    else:
        area = [rng.choice(names) for _ in range(a)]
    if kind in ("nolone", "onelone", "full"):
        seen = {}
        for c in area:
            seen[c] = seen.get(c, 0) + 1
        good = next((c for c in names if seen.get(c, 0) > 1), None)
        if good is None:
            area = [names[0]] * a
        else:
            area = [c if seen[c] > 1 else good for c in area]
        if kind == "onelone" or (kind == "full" and rng.random() < 0.5):
            area[rng.randrange(a)] = 10 ** 9
    rng.shuffle(area)
    low = -200 if kind == "back" else 0
    top = rng.choice([1, 50, 900])
    m = rng.choice([1, 1, 2, 3, 10, 100])
    y = [rng.randint(low * 100, top * 100) / 100 for _ in range(a)]
    mean = sum(y) / a
    total, size = {}, {}
    for c, v in zip(area, y):
        total[c] = total.get(c, 0.0) + v
        size[c] = size.get(c, 0) + 1
    shown = []
    for c, v in zip(area, y):
        others = total[c] - v if size[c] > 1 else 0.0
        w = "%.12f" % ((others + m * mean) / (size[c] - 1 + m))
        w = w.rstrip("0").rstrip(".")
        shown.append("0" if w == "-0" else w)
    out += ["%d %d" % (a, m), " ".join(map(str, area)), " ".join(shown)]
print("\n".join(out))
