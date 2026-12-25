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
s = word(n, "abc", kind)
if mode == "one":
    k = 1
elif mode == "two":
    k = 2
elif mode == "all":
    k = n
elif mode == "over":
    k = min(10**5, n + rng.randint(1, 3))
elif mode == "half":
    k = max(1, n // 2)
elif mode == "rand":
    k = rng.randint(1, n)
else:
    k = rng.randint(2, 5)
print(s)
print(k)
