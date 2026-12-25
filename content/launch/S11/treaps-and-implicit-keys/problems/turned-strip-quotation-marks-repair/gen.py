import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
if kind == "open":
    a = "(" * n
elif kind == "pairs":
    a = ("()" * n)[:n]
elif kind == "nest":
    a = "(" * (n // 2) + ")" * (n - n // 2)
elif kind == "wrongway":
    a = ")" * (n // 2) + "(" * (n - n // 2)
else:
    a = "".join(rng.choice("()") for _ in range(n))
print(n, q)
print(a)


def stretch():
    l, r = rng.randint(1, n), rng.randint(1, n)
    l, r = min(l, r), max(l, r)
    if (r - l) % 2 == 0 and n > 1 and rng.random() < 0.85:
        r, l = (r + 1, l) if r < n else (r - 1, l) if r > l else (r, l - 1)
    return l, r


for i in range(q):
    t = rng.choice({"turns": [1, 1, 3, 4], "moves": [2, 2, 4], "full": [4, 4, 4, 1, 3, 2]}.get(kind, [1, 2, 3, 4, 4]))
    if i == q - 1:
        t = 4
    l, r = stretch()
    if kind == "full":
        if t == 4:
            r = n - n % 2 - 2 * rng.randint(0, min(2, n // 2 - 1))
            l = 1
        elif t != 2 and rng.random() < 0.9:
            l = rng.randint(1, max(1, n // 100))
            r = n - rng.randint(0, min(n - l, n // 100))
    if t == 2:
        room = n - (r - l + 1)
        print(2, l, r, rng.choice([0, room, rng.randint(0, room)]))
    else:
        print(t, l, r)
