import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
big = 10**9 if n >= 50 else 3
uses = [0] * n
def walk(steps, start):
    room = start
    way = rng.choice([1, -1])
    for _ in range(steps):
        if rng.random() < 0.3:
            way = -way
        if way == 1:
            uses[room] += 1
            room = (room + 1) % n
        else:
            room = (room - 1) % n
            uses[room] += 1
if kind == "walk":
    walk(rng.randint(1, 3 * min(n, 6)), rng.randrange(n))
elif kind == "arc_even":
    length = rng.randint(1, n - 1)
    first = rng.randrange(n)
    for k in range(length):
        uses[(first + k) % n] = 2 * rng.randint(1, big // 2)
elif kind == "arc_path":
    length = rng.randint(2, n - 1)
    first = rng.randrange(n)
    a = rng.randrange(length)
    b = rng.randrange(a, length)
    for k in range(length):
        odd = 1 if a <= k <= b else 0
        uses[(first + k) % n] = 2 * rng.randint(1, big // 2) - odd
elif kind == "all_even":
    uses = [2 * rng.randint(1, big // 2) for _ in range(n)]
elif kind == "all_odd":
    uses = [2 * rng.randint(1, (big + 1) // 2) - 1 for _ in range(n)]
elif kind == "mixed":
    a = rng.randrange(n)
    b = rng.randrange(n)
    uses = [2 * rng.randint(1, big // 2) for _ in range(n)]
    for k in range((b - a) % n):
        uses[(a + k) % n] -= 1
elif kind == "two_arcs":
    uses = [2] * n if rng.random() < 0.5 else [2 * rng.randint(1, big // 2) for _ in range(n)]
    first = rng.randrange(n)
    uses[first] = 0
    uses[(first + max(2, n // 2)) % n] = 0
elif kind == "zero":
    pass
elif kind == "single":
    uses[rng.choice([0, n - 1, rng.randrange(n)])] = rng.randint(1, big)
elif kind == "wrap":
    reach = rng.randint(1, max(1, (n - 2) // 2))
    for k in range(-reach, reach):
        uses[k % n] = 2 * rng.randint(1, big // 2)
elif kind == "alternate":
    uses = [1 + (i % 2) for i in range(n)]
else:
    uses = [rng.choice([0, 1, 2, 3]) for _ in range(n)]
print(n)
print(*uses)
