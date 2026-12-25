import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
cases = []


def word(n, p):
    return "".join("0" if rng.random() < p else "1" for _ in range(n))


def walk(s, steps):
    row = [int(c) for c in s]
    for _ in range(steps):
        ready = [i for i in range(1, len(row) - 1) if row[i]]
        if not ready:
            break
        i = rng.choice(ready)
        row[i - 1] ^= 1
        row[i + 1] ^= 1
    return "".join(map(str, row))


def pair(n, p):
    s = word(n, p)
    return (s, walk(s, 8 * n))


if kind == "small":
    for _ in range(A[2]):
        n = rng.randint(1, A[3])
        s = word(n, rng.choice([0.2, 0.4, 0.6]))
        how = rng.choice(["walk", "walk", "walk", "any", "mirror", "shift"])
        if how == "walk":
            t = walk(s, rng.randint(0, 30))
        elif how == "any":
            t = word(n, 0.4)
        elif how == "mirror":
            t = s[::-1]
        else:
            t = s[1:] + s[0]
        cases.append((s, t))
elif kind == "every":
    n = A[2]
    rows = ["".join(str(m >> i & 1) for i in range(n)) for m in range(1 << n)]
    cases = [(a, b) for a in rows for b in rows]
    rng.shuffle(cases)
    cases = cases[:100]
    while sum(len(c[0]) for c in cases) > 600:
        cases.pop()
elif kind == "walk":
    cases = [pair(A[2], A[3] / 100)]
elif kind == "ends":
    n = A[2]
    h = n // 2
    cases = [("1" * h + "0" * (n - h), "1" * (n - h - 1) + "0" * h + "1")]
    cases = [("1" * h + "0" * (n - h), walk("1" * h + "0" * (n - h), 20000))]
elif kind == "right":
    # many alternating-parity zeros packed at the right against zeros at the left
    n = A[2]
    h = n // 2
    z = h - h % 2
    cases = [("1" * (n - z) + "0" * z, "0" * z + "1" * (n - z))]
elif kind == "off":
    n = A[2]
    z = n // 2
    cases = [("0" * z + "1" * (n - z), "1" + "0" * z + "1" * (n - z - 1))]
elif kind == "cancel":
    n = A[2]
    cases = [(("01" * n)[:n - n % 4] + "1" * (n % 4), "1" * n)]
elif kind == "many":
    left = 600
    while left > 0 and len(cases) < 100:
        n = min(left, rng.randint(1, A[2]))
        left -= n
        cases.append(pair(n, 0.4) if rng.random() < 0.7 else (word(n, 0.5), word(n, 0.5)))
print(len(cases))
for s, t in cases:
    print(len(s))
    print(s)
    print(t)
