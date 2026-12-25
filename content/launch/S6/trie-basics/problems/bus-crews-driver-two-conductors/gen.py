import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, size, al, head = A[1], A[2], A[3], A[4], A[5]
start = al[0] * head
def word():
    return start + "".join(rng.choice(al) for _ in range(rng.randint(1, size - head)))
# Args: seed n m size alphabet head [mode]
# "order": the drivers listed first have short codes (a greedy in list order takes deep conductors).
# "lonely": conductor codes are all different, so two of them only meet higher up.
# "scarce": very few conductors, each pair wanted by many drivers.
# "twins": conductors come in equal pairs, drivers extend or cut those codes.
mode = A[6] if len(A) > 6 else ""
def full():
    return "".join(rng.choice(al) for _ in range(size))
if mode == "order":
    pool = [full() for _ in range(m // 2)]
    drivers = sorted((rng.choice(pool)[:rng.randint(1, size)] for _ in range(n)), key=len)
    conductors = [rng.choice(pool) for _ in range(m)]
elif mode == "lonely":
    seen = {}
    while len(seen) < m:
        seen[full()] = True
    conductors = list(seen)
    drivers = [rng.choice(conductors) for _ in range(n)]
elif mode == "scarce":
    drivers = [word() for _ in range(n)]
    conductors = [word() for _ in range(m)]
elif mode == "twins":
    pool = [word() for _ in range(m // 2)]
    conductors = pool + pool
    rng.shuffle(conductors)
    drivers = [(rng.choice(pool) + full())[:rng.randint(1, size)] for _ in range(n)]
    m = len(conductors)
else:
    drivers = [word() for _ in range(n)]
    conductors = [word() for _ in range(m)]
print(n, m)
print("\n".join(drivers + conductors))
