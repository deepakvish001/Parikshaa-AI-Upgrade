import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, n, kind = A[0], A[1], A[2]
if n < 2:
    print(n, 0)
else:
    hidden = list(range(1, n + 1))
    rng.shuffle(hidden)
    def count(rules):
        before = [0] * n
        for a, b in rules:
            before[b - 1] |= 1 << (a - 1)
        ways = [0] * (1 << n)
        ways[0] = 1
        for used in range(1 << n):
            if ways[used]:
                for i in range(n):
                    if not used >> i & 1 and before[i] & used == before[i]:
                        ways[used | 1 << i] += ways[used]
        return ways[-1]
    def pick():
        i, j = sorted(rng.sample(range(n), 2))
        return (hidden[i], hidden[j])
    rules = []
    if kind == "chain":
        rules = [(hidden[i], hidden[i + 1]) for i in range(n - 1)]
    elif kind == "desc":
        rules = [(i + 1, i) for i in range(1, n)]
    elif kind == "lastcircle":
        rules = [(n - 1, n), (n, n - 1)]
    elif kind == "longcircle":
        rules = [(n - 2, n - 1), (n - 1, n), (n, n - 2)]
    elif kind == "twoheads":
        rules = [(1, n), (2, n)] + [(i, i + 1) for i in range(2, n - 1)]
        rules += [(1, 3)] if n > 3 else []
        while count(rules) > 10000:
            i, j = sorted(rng.sample(range(2, n), 2))
            rules.append((i, j))
    else:
        if kind == "circle":
            rules = [pick() for _ in range(rng.randint(1, n))]
            a, b = pick()
            rules += [(a, b), (b, a)]
        else:
            for _ in range(rng.randint(0, n)):
                rules.append(pick())
            while count(rules) > 10000:
                rules.append(pick())
            if kind == "dup" and rules:
                rules += [rng.choice(rules) for _ in range(4)]
    rng.shuffle(rules)
    print(n, len(rules))
    for a, b in rules:
        print(a, b)
