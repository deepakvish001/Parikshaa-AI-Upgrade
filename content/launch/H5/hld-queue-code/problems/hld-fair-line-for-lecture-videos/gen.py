import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, n, cap, people, kind = A[0], A[1], A[2], A[3], A[4]
out, live, videos, takes = [], [], 0, 0
names = ["big"] + [f"c{i}" for i in range(1, people)]
while len(out) < n:
    r = rng.random()
    if r < 0.36:
        big = rng.random() < (0.6 if kind == "big" else 1 / people)
        who = names[0] if big else rng.choice(names)
        for _ in range(min(n - len(out), rng.randint(2, 5) if big else 1)):
            videos += 1
            out.append(f"add {who} v{videos}")
    elif r < 0.72 or not live:
        takes += 1
        out.append(f"take t{takes}")
        live.append(f"t{takes}")
    else:
        t = live.pop(0 if rng.random() < 0.5 else rng.randrange(len(live)))
        out.append(f"{'crash' if rng.random() < (0.6 if kind == 'crashes' else 0.3) else 'done'} {t}")
print(len(out) + 1)
print(cap)
print("\n".join(out))
