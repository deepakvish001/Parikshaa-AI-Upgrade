import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    m = n if kind in ("full", "chain", "pairs") else rng.randint(1, n)
    live = list(range(m))
    rng.shuffle(live)
    joins = []
    if kind == "chain":
        big = live.pop()
        for i in range(m - 1):
            joins.append((big, live.pop()) if rng.random() < 0.5 else (live.pop(), big))
            big = m + i
    elif kind == "pairs":
        at = 0
        for i in range(m - 1):
            joins.append((live[at], live[at + 1]))
            at += 2
            live.append(m + i)
    else:
        for i in range(m - 1):
            for _ in range(2):
                j = rng.randrange(len(live))
                live[j], live[-1] = live[-1], live[j]
                if _ == 0:
                    a = live.pop()
            b = live.pop()
            joins.append((a, b))
            live.append(m + i)
    top = 3 if kind == "tie" else 100000000 if m > 100 else 2000
    heights = sorted(rng.randint(0, top) for _ in range(m - 1))
    if kind == "tie":
        heights = [h * 100 for h in heights]
    cut = rng.choice(heights) if heights and rng.random() < 0.7 else rng.randint(0, max(heights + [5]))
    out.append("%d %.2f %d" % (m, cut / 100, rng.randint(1, m)))
    out += ["%d %d %.2f" % (a, b, h / 100) for (a, b), h in zip(joins, heights)]
print("\n".join(out))
