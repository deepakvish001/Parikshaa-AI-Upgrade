import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

q, kind = A[1], A[2]
B = 10**9
raids = []
def span(w, size):
    size = max(1, min(size, w))
    a = rng.randint(1, w - size + 1)
    return a, a + size - 1
if kind in ("tiny", "walls", "touch", "slow", "dense"):
    w = rng.randint(1, 12)
    now = 0
    for i in range(q):
        now += 1 if kind == "dense" else rng.randint(1, 8 if kind == "slow" else 3)
        if kind == "walls":
            size = rng.randint(1, (w + 1) // 2)
            a, b = (1, size) if rng.random() < 0.5 else (w - size + 1, w)
        elif kind == "touch":
            k = max(1, w // 3)
            a = rng.randrange(0, 3) * k + 1
            a = min(a, w)
            b = min(w, a + k - 1)
        else:
            a, b = span(w, rng.randint(1, max(1, w // 2)))
        raids.append((now, a, b))
elif kind == "large":
    w = B
    now = 0
    for i in range(q):
        now += rng.randint(1, 30000)
        a, b = span(w, rng.randint(1, 10**8))
        raids.append((now, a, b))
elif kind == "narrow":
    w = 200000
    now = 0
    for i in range(q):
        now += rng.randint(1, 10)
        a, b = span(w, rng.randint(1, 60))
        raids.append((now, a, b))
elif kind in ("many", "manyback", "manyshuffle"):
    w = B
    spots = list(range(q))
    if kind == "manyback":
        spots.reverse()
    elif kind == "manyshuffle":
        rng.shuffle(spots)
    for i in range(q):
        a = 2 + spots[i] * 39000
        raids.append((i + 1, a, a + 29999))
elif kind == "swallow":
    w = B
    half = q - q // 20
    for i in range(half):
        a = 2 + i * 39000
        raids.append((i + 1, a, a + 29999))
    now = half
    for i in range(q - half):
        now += 1
        raids.append((now, rng.randint(1, 1000), B - rng.randint(0, 1000)))
elif kind == "bigtime":
    w = B
    for i in range(q):
        a, b = span(w, rng.randint(B // 3, B // 2))
        raids.append((B - q + i + 1, a, b))
elif kind == "caught":
    w = B
    piece = B // q + 1
    for i in range(q):
        a = min(B, i * piece + 1)
        raids.append((i + 1, a, min(B, a + piece + 2 * q)))
elif kind == "shrink":
    w = B
    for i in range(q):
        raids.append((i + 1, 1 + i * 2, B - i * 3))
print(w, len(raids))
for x in raids:
    print(*x)
