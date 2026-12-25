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


n, q, kind, mode = A[1], A[2], A[3], A[4]
s = word(n, "abc", kind)
n2 = n * (n + 1) // 2
if kind == "same":
    total = n
else:
    total = n2
    if n <= 2000:
        total = len({s[i:j] for i in range(n) for j in range(i + 1, n + 1)})
ks = []
for i in range(q):
    if mode == "all":
        k = i + 1
    elif mode == "deep":
        k = rng.randint(max(1, total // 2), total)
    elif mode == "edge":
        k = rng.choice([1, total, total + 1, max(1, total - 1), 10**10, 2**32 + 1])
    else:
        k = rng.randint(1, total + 2)
    ks.append(k)
if mode == "back":
    ks.sort(reverse=True)
print(s)
print(q)
print(*ks)
