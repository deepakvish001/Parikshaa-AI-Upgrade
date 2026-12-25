import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
cases = []


def turned(n, k, x):
    row = [0] * n
    for i in range(n):
        if x[i]:
            for u in range(k):
                row[(i + u) % n] ^= 1
    return (n, k, "".join(map(str, row)))


def fast(n, k, x):
    # the same row in linear time
    change = [0] * (2 * n + 1)
    for i in range(n):
        if x[i]:
            change[i] += 1
            change[i + k] -= 1
    row = [0] * (2 * n)
    running = 0
    for i in range(2 * n):
        running += change[i]
        row[i] = running
    return (n, k, "".join(str((row[i] + row[i + n]) % 2) for i in range(n)))


def bits(n, p):
    return [1 if rng.random() < p else 0 for _ in range(n)]


if kind == "small":
    for _ in range(A[2]):
        n = rng.randint(1, A[3])
        k = rng.randint(1, n)
        if rng.random() < 0.7:
            cases.append(turned(n, k, bits(n, rng.choice([0.2, 0.5, 0.8]))))
        else:
            cases.append((n, k, "".join(map(str, bits(n, 0.5)))))
elif kind == "every":
    n = A[2]
    for k in range(1, n + 1):
        for mask in range(1 << n):
            cases.append((n, k, "".join(str(mask >> i & 1) for i in range(n))))
    rng.shuffle(cases)
    cases = cases[:1000]
elif kind == "shared":
    # n and k with a large common divisor, so there are many cycles
    for _ in range(A[2]):
        g = rng.randint(2, 4)
        n = g * rng.randint(2, 12 // g)
        k = g * rng.randint(1, n // g)
        cases.append(turned(n, k, bits(n, rng.choice([0.3, 0.6]))))
elif kind == "big":
    n, k = A[2], A[3]
    cases.append(fast(n, k, bits(n, A[4] / 100)))
elif kind == "random":
    n, k = A[2], A[3]
    cases.append((n, k, "".join(map(str, bits(n, 0.5)))))
elif kind == "full":
    n, k = A[2], A[3]
    cases.append((n, k, "1" * n))
elif kind == "many":
    left = 100000
    while left > 0 and len(cases) < 1000:
        n = min(left, rng.randint(1, A[2]))
        left -= n
        k = rng.randint(1, n)
        cases.append(fast(n, k, bits(n, 0.5)))
print(len(cases))
for n, k, s in cases:
    print(n, k)
    print(s)
