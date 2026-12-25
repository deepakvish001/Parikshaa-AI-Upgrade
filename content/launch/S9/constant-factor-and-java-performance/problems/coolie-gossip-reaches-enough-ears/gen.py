import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


n, kind = A[1], A[2]
m = A[3]
k = A[4]
chats = []
def pair():
    u, v = rng.sample(range(1, n + 1), 2)
    return (u, v)
if kind == "random":
    chats = [pair() for _ in range(m)]
elif kind == "chain":
    chats = [(i % (n - 1) + 1, i % (n - 1) + 2) for i in range(m)]
elif kind == "back":
    chats = [(n - i % (n - 1), n - i % (n - 1) - 1) for i in range(m)]
elif kind == "hub":
    chats = [(1, rng.randint(2, n)) for _ in range(m)]
elif kind == "repeat":
    chats = [(1, 2) if i % 2 else (2, 1) for i in range(m)]
elif kind == "halves":
    h = max(2, n // 2)
    for i in range(m):
        if i % 2 and n - h >= 2:
            chats.append(tuple(rng.sample(range(h + 1, n + 1), 2)))
        else:
            chats.append(tuple(rng.sample(range(1, h + 1), 2)))
elif kind == "rounds":
    step = 1
    while len(chats) < m:
        for i in range(n):
            if (i // step) % 2 == 0 and i + step < n:
                chats.append((i + 1, i + step + 1))
        step = step * 2 if step * 2 < n else 1
    chats = chats[:m]
else:
    order = perm(n)
    for i in range(m):
        t = i % (n - 1)
        chats.append((order[t], order[t + 1]))
print(n, m, k)
for u, v in chats:
    print(u, v)
