import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

t, size, kind = A[1], A[2], A[3]
sweets = ["barfi", "gujiya", "halwa", "jalebi", "kaju", "ladoo", "peda", "rabri"]
counters = ["east", "gate", "hall", "north", "porch", "south", "tent", "west"]
print(t)
for _ in range(t):
    n = size if kind in ("big", "repeat") else rng.randint(1, size)
    m = 8 if kind == "big" else rng.randint(1, 8)
    menu = rng.sample(sweets, m)
    sold = menu[: max(1, m // 2)] if kind == "unsold" else menu
    if kind == "repeat":
        sold = menu[:2]
    print(n, m)
    print(*menu)
    for _ in range(n):
        print(rng.choice(counters[:3] if kind == "repeat" else counters), rng.choice(sold), rng.choice([1, 100, rng.randint(1, 100)]))
