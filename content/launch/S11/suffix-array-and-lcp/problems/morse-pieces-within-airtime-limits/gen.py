import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

def word(n, ab, kind):
    if kind == "same":
        return ab[0] * n
    if kind == "period":
        p = "".join(rng.choice(ab) for _ in range(rng.randint(2, 6)))
        return (p * n)[:n]
    if kind == "rare":
        t = [ab[0]] * n
        for _ in range(rng.randint(1, 3)):
            t[rng.randrange(n)] = ab[1]
        return "".join(t)
    if kind == "fib":
        x, y = ab[0], ab[0] + ab[1]
        while len(y) < n:
            x, y = y, y + x
        return y[:n]
    if kind == "thue":
        return "".join(ab[bin(i).count("1") % 2] for i in range(n))
    if kind == "double":
        x = "".join(rng.choice(ab) for _ in range((n + 1) // 2))
        return (x + x)[:n]
    if kind == "mirror":
        x = "".join(rng.choice(ab) for _ in range((n + 1) // 2))
        return (x + x[::-1])[:n]
    if kind == "few":
        return "".join(rng.choice(ab[:2]) for _ in range(n))
    return "".join(rng.choice(ab) for _ in range(n))


n, kind, mode = A[1], A[2], A[3]
s = word(n, ".-", kind)
total = n + 2 * s.count("-")
if mode == "all":
    lo, hi = 1, 3 * 10**5
elif mode == "none":
    lo, hi = total + 1, total + 1 + rng.randint(0, 5)
elif mode == "one":
    lo = rng.randint(1, total)
    hi = lo
elif mode == "high":
    lo, hi = max(1, total // 2), total
elif mode == "low":
    lo, hi = 1, rng.randint(1, max(1, min(total, 40)))
else:
    lo = rng.randint(1, total)
    hi = rng.randint(lo, total)
print(s)
print(lo, hi)
