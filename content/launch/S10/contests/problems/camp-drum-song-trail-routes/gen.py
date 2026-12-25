import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, n, k, K, q, kind = A[0], A[1], A[2], A[3], A[4], A[5]
letters = "abcdef"[:k]


def word(length):
    return "".join(rng.choice(letters) for _ in range(length))


if kind == "fib":
    words = [letters[(i + 1) % k] + letters[0] if k > 1 else "aa" for i in range(k)]
    words[0] = "ab" if k > 1 else "aa"
elif kind == "full":
    words = [word(4) for _ in range(k)]
    words[0] = "a" + word(3)
elif kind == "thin":
    words = [word(1) for _ in range(k)]
    words[0] = "a" + (letters[-1] if k > 1 else "a")
    words[-1] = "a" if k > 1 else "aa"
elif kind == "cycle":
    words = [letters[(i + 1) % k] for i in range(k)]
else:
    words = [word(rng.randint(1, 4)) for _ in range(k)]
    words[0] = word(rng.randint(2, 4))
size = [1] * k
for _ in range(K):
    size = [min(10**18, sum(size[ord(c) - 97] for c in w)) for w in words]
total = size[0]
paths = []
if kind in ("full", "fib", "rand", "thin") and n > 1 and (n >= 10 or rng.random() < 0.8):
    for c in letters:
        order = list(range(1, n + 1))
        rng.shuffle(order)
        for i in range(n):
            paths.append((c, i + 1, order[i]))
        for _ in range(rng.randint(1, max(1, n))):
            paths.append((c, rng.randint(1, n), rng.randint(1, n)))
else:
    for _ in range(rng.randint(0, min(2000, n * k * 2))):
        paths.append((rng.choice(letters), rng.randint(1, n), rng.randint(1, n)))
if kind == "cycle":
    paths = [(c, i, i % n + 1) for c in letters for i in range(1, n + 1)]
    paths.append((letters[0], rng.randint(1, n), rng.randint(1, n)))
if kind == "dense":
    paths = [(rng.choice(letters), rng.randint(1, n), rng.randint(1, n)) for _ in range(2000)]
print(n, k, K, q)
for w in words:
    print(w)
print(len(paths))
for p in paths:
    print(*p)
for _ in range(q):
    mode = rng.randrange(5)
    if mode == 0:
        L = total
    elif mode == 1:
        L = max(1, total - rng.randint(0, 9))
    elif mode == 2:
        L = rng.randint(1, min(total, 30))
    elif mode == 3:
        L = max(1, total // rng.choice([2, 3, 7]) + rng.randint(-1, 1))
    else:
        L = rng.randint(1, total)
    print(min(L, total))
