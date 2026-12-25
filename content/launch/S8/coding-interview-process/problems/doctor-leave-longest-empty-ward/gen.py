import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

# Args: seed T n mode
# mix | short | chain (each shift overlaps the next) | nested (short shifts inside a long one)
# twice (every shift has a twin, no leave adds empty time) | tie (equal separate shifts and gaps,
# smallest number wins) | joins (one doctor sits between two long free stretches)
day, n, mode = A[1], A[2], A[3]
print(day, n)
if mode in ("nested", "twice", "tie", "joins"):
    out = []
    if mode == "nested":
        out = [(0, day // 2)]
        for _ in range(n - 1):
            s = rng.randint(1, day // 2 - 101)
            out.append((s, s + rng.randint(1, 100)))
    elif mode == "twice":
        step = day // n
        for i in range(n // 2):
            s = 2 * i * step
            out += [(s, s + rng.randint(1, step))] * 2
        out += [out[-1]] * (n - len(out))
    elif mode == "tie":
        step = day // n
        out = [(i * step + 1, i * step + 11) for i in range(n)]
    else:
        out = [(i, i + 1) for i in range(n - 1)]
        out.append((day // 2, day // 2 + 7))
    rng.shuffle(out)
    for s, e in out:
        print(s, e)
for i in range(n if mode not in ("nested", "twice", "tie", "joins") else 0):
    if mode == "short":
        s = rng.randint(0, day - 1)
        e = min(day, s + rng.randint(1, max(1, day // n * 2)))
    elif mode == "chain":
        step = day // n
        s = i * step
        e = min(day, s + step + rng.randint(0, step))
    else:
        s = rng.randint(0, day - 1)
        e = rng.randint(s + 1, day)
    print(s, e)
