import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, n, slow, bad_for, good_for, hold, kind = A[0], A[1], A[2], A[3], A[4], A[5], A[6]
now, out = rng.randint(0, 5), []
ill = [False, False]
turn = {"calm": 0.05, "flap": 0.22, "both": 0.12}[kind]
for _ in range(n):
    now += rng.choice([1, 2, 5, 5, 5])
    words = []
    for i in (0, 1):
        if rng.random() < turn * (0.4 if i and kind == "flap" else 1):
            ill[i] = not ill[i]
        bad = rng.random() < (0.96 if ill[i] else 0.03)
        if bad:
            words.append("x" if rng.random() < 0.5 else str(rng.choice([slow + 1, slow + rng.randint(1, 900)])))
        else:
            words.append(str(rng.choice([slow, rng.randint(1, slow)])))
    out.append(f"{now} {words[0]} {words[1]}")
print(n + 1)
print(slow, bad_for, good_for, hold)
print("\n".join(out))
