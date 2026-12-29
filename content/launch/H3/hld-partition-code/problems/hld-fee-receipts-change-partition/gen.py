import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, n, start, kind = A[0], A[1], A[2], A[3]
count, out, known = start, [], []
sizes = 0
while len(out) < n:
    r = rng.random()
    if r < (0.12 if kind == "busy" else 0.02) and sizes < 40:
        sizes += 1
        count = rng.choice([count + 1, count + 1, count * 2, count - 1, count, rng.randint(1, 50)])
        count = max(1, min(50, count))
        out.append(f"resize {count}")
    elif r < 0.2 and kind == "busy":
        out.append("loads")
    elif known and r < 0.35:
        out.append("put " + rng.choice(known))
    else:
        k = rng.choice("fgr") + str(rng.randint(1, 5 * n))
        known.append(k)
        out.append("put " + k)
if kind != "busy":
    out[-2:] = [f"resize {count % 50 + 1}", "loads"]
print(len(out) + 1)
print(start)
print("\n".join(out))
