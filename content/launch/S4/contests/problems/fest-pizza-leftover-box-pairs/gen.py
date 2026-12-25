import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
def box(a, b, top=10**9):
    k = rng.randint(1, max(1, top // b))
    return (a * k, b * k)
boxes = []
if kind in ("tiny", "small"):
    top = 6 if kind == "tiny" else 16
    for i in range(n):
        b = rng.randint(2, top)
        boxes.append((rng.randint(1, b - 1), b))
elif kind == "half":
    boxes = [box(1, 2, 2000) for _ in range(n)]
elif kind == "two":
    b = rng.randint(3, 40)
    a = rng.randint(1, b - 1)
    boxes = [box(a, b) if rng.random() < 0.5 else box(b - a, b) for _ in range(n)]
elif kind == "none":
    for i in range(n):
        b = rng.randint(5, 10**9)
        boxes.append((rng.randint(1, (b - 1) // 2), b))
elif kind == "few":
    bases = [(1, 3), (1, 7), (2, 9), (5, 11), (3, 14), (1, 2)]
    for i in range(n):
        a, b = rng.choice(bases)
        if rng.random() < 0.5:
            a = b - a
        boxes.append(box(a, b))
elif kind == "near":
    for i in range(n):
        b = 10**9 - rng.randint(0, 3)
        a = b // 3 + rng.randint(-2, 2)
        boxes.append((a, b) if i % 2 else (b - a, b))
elif kind == "mates":
    while len(boxes) < n:
        b = rng.randint(2, 10**9)
        a = rng.randint(1, b - 1)
        boxes.append((a, b))
        boxes.append((b - a, b))
    boxes = boxes[:n]
    rng.shuffle(boxes)
elif kind == "tenths":
    for i in range(n):
        b = rng.choice([10, 20, 30, 70, 90, 100])
        boxes.append((rng.randint(1, b - 1), b))
print(n)
for a, b in boxes:
    print(a, b)
