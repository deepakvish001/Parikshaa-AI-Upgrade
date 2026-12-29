import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, n, lease, kind = A[0], A[1], A[2], A[3]
out, live, now, adds, takes = [], [], 0, 0, 0
while len(out) < n:
    now += rng.choice([0, 0, 1, 1, 2, max(1, lease // 3)] if kind != "slow" else [0, 1, max(1, lease // 2), lease])
    r = rng.random()
    if r < 0.27:
        adds += 1
        out.append(f"add {now} r{adds}")
    elif r < 0.6 or not live:
        takes += 1
        out.append(f"take {now} t{takes}")
        live.append(f"t{takes}")
    else:
        t = live[0] if rng.random() < 0.5 else rng.choice(live[-4:])
        s = rng.random()
        what = "ack" if s < 0.55 else "extend" if s < 0.8 else "crash"
        out.append(f"{what} {now} {t}")
        if what == "crash" or (what == "ack" and rng.random() < 0.8):
            live.remove(t)
print(len(out) + 1)
print(lease)
print("\n".join(out))
