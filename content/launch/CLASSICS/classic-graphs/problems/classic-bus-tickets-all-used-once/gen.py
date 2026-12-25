import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
letters = "abcdefghijklmnopqrstuvwxyz"


def word(i, width):
    s = ""
    for _ in range(width):
        s = letters[i % 26] + s
        i //= 26
    return s


def walk(pool, steps):
    route = ["depot"]
    while len(route) <= steps:
        nxt = rng.choice(pool)
        if nxt != route[-1]:
            route.append(nxt)
    return route


if kind == "few":
    route = walk(["depot", "bazar", "mela"], n)
elif kind == "many":
    route = walk(["depot"] + [word(i, 4) for i in rng.sample(range(26 ** 4), n)], n)
elif kind == "mixed":
    route = walk(["depot", "a", "aa", "b", "ab", "z", "c", "cccccc"], n)
elif kind == "mid":
    route = walk(["depot"] + [word(i, 3) for i in range(max(3, n // 500 if n > 100 else 5))], n)
elif kind == "hub":
    spokes = [word(i, 5) for i in rng.sample(range(26 ** 5), max(1, n // 2))]
    route = ["depot"]
    for s in spokes:
        route += [s, "depot"]
    route = route[: n + 1]
elif kind == "hubdead":
    route = ["depot"]
    for i in range((n - 1) // 2):
        route += [word(rng.randrange(26 ** 3), 3) + "zz", "depot"]
    route.append("a")
elif kind == "pingpong":
    route = ["depot" if i % 2 == 0 else "abc" for i in range(n + 1)]
elif kind == "line":
    route = ["depot"] + [word(i, 4) for i in rng.sample(range(26 ** 4), n)]
elif kind == "trap":
    loops = []
    left = n
    route = ["depot"]
    tail = rng.randint(1, max(1, min(4, n)))
    while left - tail >= 2:
        size = rng.randint(2, min(4, left - tail))
        loop = [word(rng.randrange(30), 2) + "m" for _ in range(size - 1)]
        clean = [s for i, s in enumerate(loop) if i == 0 or s != loop[i - 1]]
        route += clean + ["depot"]
        left -= len(clean) + 1
    route += ["a" * (i + 1) for i in range(tail)]
elif kind == "longtrap":
    half = n // 2
    route = ["depot"]
    for i in range(half // 2):
        route += ["y" + word(i, 3), "depot"]
    route += ["a" + word(i, 3) for i in range(n - (len(route) - 1))]
else:
    raise SystemExit("unknown kind")

tickets = [(route[i], route[i + 1]) for i in range(len(route) - 1)]
rng.shuffle(tickets)
print(len(tickets))
for a, b in tickets:
    print(a, b)
