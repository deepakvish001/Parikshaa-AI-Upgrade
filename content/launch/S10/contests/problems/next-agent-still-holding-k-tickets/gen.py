import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind, top, mode = A[1], A[2], A[3]
big = mode == "max"
n = top if big else rng.randint(1, top)
q = top if big else rng.randint(1, top)
V = 10**6
if kind == "small":
    t = [rng.randint(0, 5) for _ in range(n)]
    val = lambda: rng.randint(1, 6)
elif kind == "drain":
    t = [rng.randint(0, 4) for _ in range(n)]
    val = lambda: rng.randint(1, 9)
elif kind in ("huge", "long"):
    t = [V] * n
    val = lambda: V
else:
    t = [rng.randint(0, V) for _ in range(n)]
    val = lambda: rng.randint(1, V)
def span():
    if big:
        l = rng.randint(1, max(1, n // 50))
        r = rng.randint(n - n // 50, n)
        return l, max(l, r)
    l = rng.randint(1, n)
    r = rng.randint(1, n)
    return min(l, r), max(l, r)
events = []
for i in range(q):
    roll = rng.random()
    if i == q - 1:
        roll = 0.99
    l, r = span()
    if kind == "mixed" and rng.random() < 0.6:
        l = rng.randint(1, n)
        r = rng.randint(l, n)
    if kind == "huge":
        ev = 1 if i < q * 3 // 4 else (2 if roll < 0.3 else 3)
    elif kind == "long":
        ev = 3 if i % 2 else 1
    elif kind == "late":
        ev = 3 if roll < 0.8 or i == q - 1 else (1 if roll < 0.9 else 2)
    elif kind == "drain":
        ev = 1 if roll < 0.3 else (2 if roll < 0.65 else 3)
    else:
        ev = 1 if roll < 0.35 else (2 if roll < 0.6 else 3)
    if i == q - 1:
        ev = 3
    if ev == 3:
        p = rng.randint(1, n)
        if big and kind in ("late", "huge", "long", "mixed"):
            p = rng.randint(1, max(1, n // 20))
        if kind in ("small", "drain"):
            k = rng.randint(1, 12)
        elif kind == "huge":
            k = rng.choice([2**31, 2**32 + 5, V * (q // 2), 3 * 10**9, 10**11])
        elif kind == "late":
            k = rng.choice([10**11, 10**10, rng.randint(1, 10**9)])
        elif kind == "long":
            k = rng.choice([10**11, V * (i // 2), 2**31 + 1])
        else:
            k = rng.randint(1, 3 * V)
        events.append(f"3 {p} {max(1, min(k, 10**11))}")
    else:
        events.append(f"{ev} {l} {r} {val()}")
print(n, q)
print(*t)
print("\n".join(events))
