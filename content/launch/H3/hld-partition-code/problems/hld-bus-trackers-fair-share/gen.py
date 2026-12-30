import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, m, size, points, extra, kind = A[0], A[1], A[2], A[3], A[4], A[5]
pool = "mor maina tota koel baaz hans bulbul chakor titar sarus".split()
if kind == "big":
    pool += [f"s{i}" for i in range(1, 11)]
on, riding, out, k = [], [], [], 0
for _ in range(rng.randint(2, 4) if kind != "big" else 14):
    on.append(rng.choice([p for p in pool if p not in on]))
    out.append("up " + on[-1])
turn = {"mix": 0.14, "churn": 0.3, "calm": 0.03, "big": 0.02}[kind]
while len(out) < m:
    r = rng.random()
    if r < turn:
        off = [p for p in pool if p not in on]
        if len(on) > 1 and (not off or rng.random() < 0.5):
            out.append("down " + on.pop(rng.randrange(len(on))))
        elif off:
            on.append(rng.choice(off))
            out.append("up " + on[-1])
    elif riding and r < turn + (0.3 if (len(out) // 25) % 2 else 0.12):
        out.append("close " + riding.pop(rng.randrange(len(riding))))
    elif riding and r < turn + 0.35 and rng.random() < 0.2:
        out.append(rng.choice(["connect ", "connect ", "close x"]) + rng.choice(riding))
    else:
        k += 1
        riding.append("r" + str(k * rng.randint(1, 3) * 7 % 9973))
        out.append("connect " + riding[-1])
print(len(out) + 1)
print(size, points, extra)
print("\n".join(out))
