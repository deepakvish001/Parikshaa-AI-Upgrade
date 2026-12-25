import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, wide, top, kind = A[1], A[2], A[3], A[4], A[5]
timer = [rng.randint(0, top) for _ in range(n)]
smart = [rng.randint(0, top) for _ in range(n)]


def table(z, style):
    unit = max(1, top // z)
    if style == "hump":
        diffs = [rng.randint(0, unit) for _ in range(z // 2)] + [-rng.randint(0, unit) for _ in range(z - z // 2)]
    elif style == "cap":
        j = rng.randint(1, z)
        diffs = [unit] * j + [0] * (z - j)
    elif style == "fall":
        diffs = [-rng.randint(0, unit) for _ in range(z)]
    elif style == "drop":
        diffs = [rng.randint(0, max(1, unit // 6)) for _ in range(z - 1)] + [-unit]
    elif style == "tent" and z > 1:
        # a straight rise to one sharp top, then a straight fall
        j = rng.randint(1, z - 1) if z < 20 else rng.choice([1, z // 2, z - 2, z - 1])
        diffs = [top // j] * j + [-(top // (z - j))] * (z - j)
    elif style == "line":
        diffs = [rng.randint(-unit, unit)] * z
    else:
        diffs = [rng.randint(-unit, unit) for _ in range(z)]
    diffs.sort(reverse=True)
    out = [0]
    for d in diffs:
        out.append(out[-1] + d)
    low = min(out)
    return [x - low for x in out]


styles = ["any", "hump", "cap", "fall", "drop", "line", "tent"]
corridors = []
for i in range(q):
    z = wide if kind in ("full", "ring", "pull") else rng.randint(1, wide)
    if kind == "ring":
        at = i * n // q
        signals = [(at + x) % n + 1 for x in range(z)]
    else:
        signals = rng.sample(range(1, n + 1), z)
    style = kind if kind in styles else rng.choice(styles)
    if kind == "pull":
        style = "hump" if i % 2 else "drop"
    corridors.append((signals, table(z, style)))
if kind == "pull":
    # nearly equal own costs: the bills decide, and whole corridors move together
    for i in range(n):
        timer[i] = top // 2 + rng.randint(0, max(1, top // 20))
        smart[i] = top // 2 + rng.randint(0, max(1, top // 20))
if kind in ("ring", "full"):
    for i in range(n):
        if rng.random() < 0.5:
            timer[i] //= 4
            smart[i] //= 4
print(n, q)
print(*timer)
print(*smart)
for signals, price in corridors:
    print(len(signals), *signals)
    print(*price)
