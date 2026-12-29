import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, n, first, cap, tries, kind = A[0], A[1], A[2], A[3], A[4], A[5]
out, now, adds, held = [], 0, 0, 0
while len(out) < n:
    now += rng.choice([0, 0, 1, 1, 2, first] if kind != "calm" else [0, 1, first, cap])
    r = rng.random()
    if r < (0.12 if kind == "sick" else 0.2):
        adds += 1
        out.append(f"add {now} c{adds}")
    elif r < 0.52:
        out.append(f"take {now}")
        held += 1
    elif r < 0.9:
        s = rng.random()
        bad = 0.85 if kind == "sick" else 0.55
        out.append(f"{'busy' if s < bad else 'wrong' if s < bad + 0.07 else 'ok'} {now}")
    elif r < 0.965:
        out.append(f"parked {now}")
    else:
        out.append(f"again {now}")
print(len(out) + 1)
print(first, cap, tries)
print("\n".join(out))
