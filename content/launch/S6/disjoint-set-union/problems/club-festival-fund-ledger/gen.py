import random
import sys

# Other kinds: "deep" is a long path built by merges, then spends at its far end.
# "exact" spends exactly the joined box, then one rupee more.
# "again" merges students of the same club many times between donations and spends.
A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
if kind == "deep":
    # join (i+1, i) so that a forest without union by size becomes one long path
    top = min(n, q // 2)
    print(n, q)
    for i in range(1, top):
        print(1, i + 1, i)
    print(2, 1, 10**9)
    for i in range(q - top):
        print(3, 1, 1)
    sys.exit()
if kind == "exact":
    # join pairs, donate to both members, then spend the whole box and one more rupee
    out = []
    order = rng.sample(range(1, n + 1), n)
    for i in range(0, n - 1, 2):
        if len(out) + 5 > q:
            break
        a, b = order[i], order[i + 1]
        v, w = rng.randint(1, 10**9 // 2), rng.randint(1, 10**9 // 2)
        out += [(2, a, v), (2, b, w), (1, a, b), (3, b, v + w), (3, a, 1)]
    out += [(3, order[0], 1)] * (q - len(out))
    print(n, q)
    for e in out:
        print(*e)
    sys.exit()
if kind == "again":
    # grow a few clubs, then ask to merge students who are already together
    groups = 20
    print(n, q)
    for i in range(q):
        g = rng.randrange(groups)
        a = g + 1 + groups * rng.randrange(min(5, n // groups))
        b = g + 1 + groups * rng.randrange(min(5, n // groups))
        t = 3 if i == q - 1 else rng.choice([1, 1, 2, 3])
        print(t, a, b if t == 1 else rng.randint(1, 10**6))
    sys.exit()

print(n, q)
for i in range(q):
    if kind == "chain":
        if i < q - 200 and i + 2 <= n:
            print(1, i + 1, i + 2)
        else:
            print(3, rng.randint(1, n), 1)
    elif kind == "rich":
        if i == q - 1:
            print(3, 1, 1)
        elif i % 2 == 0:
            print(2, rng.randint(1, n), 10**9)
        else:
            print(1, 1, rng.randint(1, n))
    else:
        t = 3 if i == q - 1 else rng.choice([1, 2, 2, 3])
        if t == 1:
            print(1, rng.randint(1, n), rng.randint(1, n))
        else:
            print(t, rng.randint(1, n), rng.randint(1, 20))
