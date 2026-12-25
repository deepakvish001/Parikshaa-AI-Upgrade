import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, k, e, kind = A[1], A[2], A[3], A[4], A[5]
def room():
    return rng.randint(1, n)
names = list(range(1, n + 1))
rng.shuffle(names)
doors = []
stairs = rng.sample(names, e)
if kind == "path":
    m = n - 1
    keys = list(range(1, k + 1))
    rng.shuffle(keys)
    doors = [(names[i], names[i + 1], keys[i % k]) for i in range(n - 1)]
    stairs = [names[0]] if e == 1 else [names[0], names[-1]]
    rng.shuffle(doors)
elif kind == "chain":
    stairs = [names[-1]]
    doors = [(names[i + 1], names[i], 0) for i in range(min(n - 1, m))]
    while len(doors) < m:
        doors.append((names[0], names[0], rng.randint(1, k)))
elif kind == "star":
    m = n - 1
    stairs = [names[0]]
    doors = [(names[0], names[i], rng.randint(1, k)) for i in range(1, n)]
    rng.shuffle(doors)
elif kind == "twoways":
    order = names
    for i in range(n - 1):
        if len(doors) + 2 > m:
            break
        a = rng.randint(1, k)
        b = a if rng.random() < 0.3 else rng.randint(1, k)
        p = order[rng.randint(max(0, i - 2), i)]
        doors.append((p, order[i + 1], a))
        doors.append((order[i + 1], p, b))
    m = len(doors)
    stairs = order[:e]
else:
    for _ in range(m):
        c = rng.randint(1, k)
        if kind == "free":
            c = 0 if rng.random() < 0.5 else c
        if kind == "onekey":
            c = 1
        doors.append((room(), room(), c))
print(n, m, k, len(stairs))
print(*stairs)
for d in doors:
    print(*d)
