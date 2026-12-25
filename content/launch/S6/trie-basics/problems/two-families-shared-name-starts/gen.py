import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, size, al, head = A[1], A[2], A[3], A[4], A[5]
start = al[0] * head
def word():
    return start + "".join(rng.choice(al) for _ in range(rng.randint(1, size - head)))
# Args: seed n m size alphabet head [mode]
# "same": nearly every person has the one same long name (the total passes 32 bits).
# "apart": the two families differ in the first letter but match afterwards, except a few.
# "stems": names are beginnings of one long name, short against long on both sides.
# "clans": the bride's family uses a few names many times over.
mode = A[6] if len(A) > 6 else ""
def full():
    return "".join(rng.choice(al) for _ in range(size))
if mode == "same":
    one = full()
    rows = [one if rng.randint(1, 50) > 1 else word() for _ in range(n + m)]
elif mode == "apart":
    pool = [full()[1:] for _ in range(20)]
    rows = [("a" if i < n or i % 100 == 0 else "b") + rng.choice(pool) for i in range(n + m)]
elif mode == "stems":
    one = full()
    rows = [one[:rng.randint(1, size)] for _ in range(n + m)]
elif mode == "clans":
    pool = [full() for _ in range(3)]
    rows = [rng.choice(pool) for _ in range(n)] + [rng.choice(pool)[:rng.randint(1, size)] for _ in range(m)]
else:
    rows = [word() for _ in range(n + m)]
print(n, m)
print("\n".join(rows))
