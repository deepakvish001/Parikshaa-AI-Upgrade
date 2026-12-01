# Args: seed n vlo vhi [mode]. Prints one test: n sheet numbers in vlo..vhi.
# Modes: random (default), sorted (rising), reversed (falling), organ (rising then falling),
#        equal (all the same), few (only 3 different values), saw (rising runs of 100, again
#        and again), alt (two values in turn), nearly (sorted, then 10 random swaps).
import random
import sys

args = sys.stdin.readline().split()
seed, n, vlo, vhi = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)

if mode == "equal":
    a = [rng.randint(vlo, vhi)] * n
elif mode == "few":
    pool = [rng.randint(vlo, vhi) for _ in range(3)]
    a = [rng.choice(pool) for _ in range(n)]
elif mode == "alt":
    x, y = rng.randint(vlo, vhi), rng.randint(vlo, vhi)
    a = [x if i % 2 == 0 else y for i in range(n)]
elif mode == "saw":
    run = sorted(rng.randint(vlo, vhi) for _ in range(100))
    a = [run[i % 100] for i in range(n)]
else:
    a = [rng.randint(vlo, vhi) for _ in range(n)]
    if mode in ("sorted", "nearly"):
        a.sort()
    elif mode == "reversed":
        a.sort(reverse=True)
    elif mode == "organ":
        a.sort()
        a = a[0::2] + a[1::2][::-1]
    if mode == "nearly":
        for _ in range(10):
            i, j = rng.randrange(n), rng.randrange(n)
            a[i], a[j] = a[j], a[i]
print(n)
print(" ".join(map(str, a)))
