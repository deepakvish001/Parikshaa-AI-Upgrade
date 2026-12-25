import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]

def char(size):
    first = {1: (0, 127), 2: (192, 223), 3: (224, 239), 4: (240, 247)}[size]
    return [rng.randint(*first)] + [rng.randint(128, 191) for _ in range(size - 1)]

if kind == "noise":
    msg = [rng.randint(0, 255) for _ in range(n)]
else:
    fixed = {"ascii": 1, "two": 2, "three": 3, "four": 4}.get(kind)
    msg = []
    while len(msg) < n:
        size = fixed or rng.randint(1, 4)
        if len(msg) + size > n:
            size = 1
        msg += char(size)
    if kind == "cut":
        msg = msg[:max(0, n - 3)] + char(4)[:min(n, 3)]
    elif kind == "badtail":
        msg[-1] = rng.choice([128, 191, 248, 255])
    elif kind == "badfollow":
        msg = msg[:max(0, n - 4)] + [240, 128, rng.choice([65, 192, 255]), 128][-n:]
    elif kind == "badhead":
        msg = msg[:max(0, n - 4)] + [rng.randint(248, 255), 128, 128, 128][-n:]
    elif kind == "flip":
        msg[rng.randrange(len(msg))] = rng.randint(0, 255)
print(len(msg))
print(*msg)
