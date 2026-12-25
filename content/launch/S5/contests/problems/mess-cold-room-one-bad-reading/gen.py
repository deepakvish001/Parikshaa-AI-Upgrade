import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
top = 10**6
if kind == "small":
    D = rng.randint(0, 3)
    temp = [rng.randint(-3, 3) for _ in range(n)]
elif kind == "two":
    D = rng.randint(0, 1)
    temp = [rng.choice([2, 2, 2, 7, -4]) for _ in range(n)]
elif kind == "equal":
    D = 0
    temp = [5] * n
elif kind == "spikes":
    D = 4
    temp = [rng.randint(0, 4) for _ in range(n)]
    for i in range(n):
        if rng.random() < 0.15:
            temp[i] = rng.choice([-top, top])
elif kind == "sorted":
    step = rng.randint(1, 3)
    D = step * rng.randint(0, 5)
    temp = [i * step - n for i in range(n)]
    if rng.random() < 0.5:
        temp.reverse()
elif kind == "random":
    D = rng.randint(0, top)
    temp = [rng.randint(-top, top) for _ in range(n)]
elif kind == "calm":
    D = 2 * top
    temp = [rng.randint(-top, top) for _ in range(n)]
elif kind == "oneside":
    D = 10
    temp = [rng.randint(0, 10) for _ in range(n)]
    for i in range(3, n, 1 + n // 50):
        temp[i] = -top
elif kind == "drift":
    D = 1000
    temp = []
    x = 0
    for i in range(n):
        x = max(-top, min(top, x + rng.randint(-20, 21)))
        temp.append(x if rng.random() > 0.002 else top)
elif kind == "tight":
    D = 1
    temp = [rng.choice([0, 1]) for _ in range(n)]
    for i in range(0, n, n // 100 + 2):
        temp[i] = rng.choice([-9, 9])
print(n, D)
print(*temp)
