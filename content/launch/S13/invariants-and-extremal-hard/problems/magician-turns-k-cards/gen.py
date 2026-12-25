import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, n, gap, kind, look = A[1], A[2], A[3], A[4], A[5]
# gap: a number for n - k, "e" and "o" for even and odd k, "x" for any k
print(t)
for _ in range(t):
    m = n if n > 11 or isinstance(gap, int) else rng.randint(2, n)
    if isinstance(gap, int):
        k = max(2, m - int(gap))
    elif gap == "x":
        k = rng.randint(2, m)
    else:
        ks = [v for v in range(2, m + 1) if v % 2 == (gap == "o")] or [2]
        k = rng.choice(ks)
    if look == "all":
        a = rng.sample(range(1, max(2 * m, 20) + 1), m)
    elif look == "pair":
        a = rng.sample(range(1, max(2 * m, 20) + 1), m)
        i, j = rng.sample(range(m), 2)
        a[i] = a[j]
    elif look == "few":
        a = [rng.randint(1, 3) for _ in range(m)]
    elif look == "last":
        a = [1] * (m - 1) + [2]
    elif look == "comb":
        # equal cards on odd places, different cards on even places
        a = [7 if i % 2 == 0 else 10 + i for i in range(m)]
    elif look == "wave":
        # a pattern that repeats on the even places
        a = [100 + i if i % 2 == 0 else 1 + (i // 2) % 2 for i in range(m)]
    b = a[:]
    for _ in range(rng.randint(0, 12) if m < 100 else 20):
        i = rng.randint(0, m - k)
        b[i:i + k] = b[i:i + k][::-1]
    way = kind
    if kind == "mix":
        way = rng.choice(["reach", "near", "turn", "class", "shuffle"])
    if way == "near" and m > 2:
        # one more swap of two places of the same parity
        i = rng.randint(0, m - 3)
        j = rng.randrange(i + 2, m, 2)
        b[i], b[j] = b[j], b[i]
    elif way == "turn":
        d = rng.randint(1, m - 1)
        b = b[d:] + b[:d]
    elif way == "class":
        x, y = b[::2], b[1::2]
        rng.shuffle(x)
        rng.shuffle(y)
        b[::2], b[1::2] = x, y
    elif way == "evens" and m > 4:
        y = b[1::2]
        i, j = rng.sample(range(len(y)), 2)
        y[i], y[j] = y[j], y[i]
        b[1::2] = y
    elif way == "shuffle":
        rng.shuffle(b)
    elif way == "other":
        b[rng.randint(0, m - 1)] += 1
    print(m, k)
    print(*a)
    print(*b)
