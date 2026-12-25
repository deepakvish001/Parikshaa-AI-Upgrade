import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])
# Args: seed n mt mw [mode]. Modes: frac (every t below w), near (t and w almost equal),
# apart (long cheap jobs mixed with short heavy ones), equal (all jobs the same).

if len(A) > 4:
    n, mt, mw, mode = A[1], A[2], A[3], A[4]
    print(n)
    for _ in range(n):
        if mode == "frac":
            print(rng.randint(1, mt // 2), rng.randint(mt // 2 + 1, mw))
        elif mode == "near":
            print(rng.randint(mt - 2, mt), rng.randint(mw - 2, mw))
        elif mode == "apart":
            print(*((mt, rng.randint(1, 3)) if rng.randrange(2) else (rng.randint(1, 3), mw)))
        else:
            print(mt, mw)
    sys.exit()

n, mt, mw = A[1], A[2], A[3]
print(n)
for _ in range(n):
    print(rng.randint(1, mt), rng.randint(1, mw))
