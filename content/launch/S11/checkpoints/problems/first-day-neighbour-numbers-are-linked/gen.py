import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
m, q = A[3], A[4]
E = []
label = list(range(1, n + 1))
if kind == "random":
    E = [(rng.randint(1, n), rng.randint(1, n)) for _ in range(m)]
elif kind == "near":
    for _ in range(m):
        a = rng.randint(1, n)
        E.append((a, max(1, min(n, a + rng.choice((-2, -1, 1, 2))))))
elif kind == "line":
    order = list(range(1, n))
    rng.shuffle(order)
    E = [(i, i + 1) for i in order[:m]]
elif kind == "skip":
    # neighbours link only through posts that are far apart
    E = [(i, i + 2) for i in range(1, n - 1)]
    E.append((1, 2))
    rng.shuffle(E)
    E = E[:m]
elif kind == "star":
    hub = rng.randint(1, n)
    others = [i for i in range(1, n + 1) if i != hub]
    rng.shuffle(others)
    E = [(hub, i) for i in others[:m]]
elif kind == "tree":
    E = [(rng.randint(max(1, i - 5), i - 1), i) for i in range(2, n + 1)]
    rng.shuffle(E)
    E = E[:m]
elif kind == "chain":
    # one long path over shuffled posts
    rng.shuffle(label)
    E = [(label[i], label[i + 1]) for i in range(n - 1)][:m]
elif kind == "halves":
    half = n // 2
    E = [(i, half + i) for i in range(1, half + 1)] + [(half + i, half + i + 1) for i in range(1, half)]
    rng.shuffle(E)
    E = E[:m]
else:
    E = []
print(n, len(E), q)
for a, b in E:
    print(a, b)
for _ in range(q):
    style = rng.choice(("any", "wide", "full", "one"))
    if style == "any":
        l = rng.randint(1, n)
        r = rng.randint(l, n)
    elif style == "one":
        l = r = rng.randint(1, n)
        if rng.random() < 0.7:
            r = min(n, l + rng.randint(1, 3))
    elif style == "wide":
        l = rng.randint(1, max(1, n // 20))
        r = rng.randint(n - n // 20, n)
    else:
        l, r = 1, n
    width = r - l + 1
    k = rng.choice((rng.randint(1, width), min(width, rng.randint(2, 4)), max(1, width // 2), width))
    print(l, r, k)
