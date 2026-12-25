import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, n, q, k, kind, shape = A[0], A[1], A[2], A[3], A[4], A[5]
parent = [0, 0]
for i in range(2, n + 1):
    if shape == "path":
        parent.append(i - 1)
    elif shape == "star":
        parent.append(1)
    elif shape == "binary":
        parent.append(i // 2)
    elif shape == "broom":
        parent.append(i - 1 if i <= n // 2 else n // 2)
    elif shape == "deep":
        parent.append(rng.randint(max(1, i - 3), i - 1))
    else:
        parent.append(rng.randint(1, i - 1))
label = [0, 1] + rng.sample(range(2, n + 1), n - 1) if seed % 3 else list(range(n + 1))
final = [0] * (n + 1)
children = [[] for _ in range(n + 1)]
for i in range(2, n + 1):
    final[label[i]] = label[parent[i]]
    children[label[parent[i]]].append(label[i])
top = 1000 if kind == "big" else 3


def sack():
    if kind == "sparse":
        return 0 if rng.random() < 0.95 else rng.randint(1, 1000)
    if kind == "pairs":
        return rng.choice([0, 512, 1000])
    return rng.randint(0, top)


a = [0] + [sack() for _ in range(n)]
print(n, q, k)
if n > 1:
    print(*final[2:])
print(*a[1:])


def counting(v, limit):
    total, found, level, steps, seen = 0, [], [v], 0, 1
    while level:
        steps += 1
        level = [c for u in level for c in children[u]]
        seen += len(level)
        if seen > limit:
            return None
        if ((steps + k - 1) // k) % 2 == 1:
            for u in level:
                total ^= a[u]
                found.append(u)
    return total, found


emitted = 0
budget = 3000000
while emitted < q:
    v = rng.randint(1, n)
    if kind == "root":
        v = 1
    if emitted == q - 1:
        print(2, v)
        emitted += 1
        continue
    roll = rng.random()
    if roll < 0.35 and budget > 0:
        got = counting(v, 400)
        if got is not None and got[1]:
            total, found = got
            budget -= len(found) + 1
            u = rng.choice(found)
            x = a[u] ^ total
            if total and x <= 1000:
                a[u] = x
                print(1, u, x)
                emitted += 1
        if emitted < q:
            print(2, v)
            emitted += 1
    elif roll < 0.65:
        u = rng.randint(1, n)
        a[u] = sack()
        print(1, u, a[u])
        emitted += 1
    else:
        print(2, v)
        emitted += 1
