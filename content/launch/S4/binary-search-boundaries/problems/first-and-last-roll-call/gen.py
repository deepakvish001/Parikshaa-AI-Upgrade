# Args: seed n q maxv mode qmode. Prints one test: "n q", the n room numbers (non-decreasing), then the q asked rooms.
# Size note: n and q go up to 5 * 10^4 and room numbers up to 10^6 (at most 8 bytes with the space), so the largest
# test is about 800 KB of input and 600 KB of output, under the 900 KB cap.
# Modes (the sheet):
#   random   - n numbers uniform in 1..maxv, sorted (a small maxv gives many repeats)
#   distinct - n different numbers from 1..maxv, sorted (needs maxv >= n)
#   same     - every number is maxv (one huge block)
#   longrun  - random numbers, but the middle half of the sheet is one block
#   few      - only 3 different rooms, with long blocks
# Query modes:
#   mix      - half the asked rooms are on the sheet, half are random in 1..maxv
#   present  - every asked room is on the sheet
#   absent   - asked rooms that are not on the sheet when possible (below, between and above)
#   ends     - the first room, the last room, one below the first and one above the last
#   bigblock - every asked room is the room of the middle line (the largest block in longrun / same)
import random
import sys

args = sys.stdin.readline().split()
seed, n, q, maxv = int(args[0]), int(args[1]), int(args[2]), int(args[3])
mode = args[4] if len(args) > 4 else "random"
qmode = args[5] if len(args) > 5 else "mix"
rng = random.Random(seed)

if mode == "distinct":
    a = sorted(rng.sample(range(1, maxv + 1), n))
elif mode == "same":
    a = [maxv] * n
elif mode == "longrun":
    a = sorted(rng.randint(1, maxv) for _ in range(n))
    mid = a[n // 2]
    for i in range(n // 4, 3 * n // 4):
        a[i] = mid  # still sorted: a[n // 4] <= mid <= a[3 * n // 4 - 1]
elif mode == "few":
    vals = sorted(rng.sample(range(1, maxv + 1), min(3, maxv)))
    a = sorted(rng.choice(vals) for _ in range(n))
else:
    a = sorted(rng.randint(1, maxv) for _ in range(n))

present = sorted(set(a))
pset = set(present)


def absent_value():
    for _ in range(50):
        v = rng.randint(1, maxv)
        if v not in pset:
            return v
    return rng.randint(1, maxv)


xs = []
for t in range(q):
    if qmode == "present":
        xs.append(rng.choice(a))
    elif qmode == "absent":
        xs.append(absent_value())
    elif qmode == "ends":
        c = [a[0], a[-1], max(1, a[0] - 1), min(maxv, a[-1] + 1), min(10**6, a[-1] + 1)]
        xs.append(c[t % len(c)])
    elif qmode == "bigblock":
        xs.append(a[n // 2])
    else:
        xs.append(rng.choice(a) if t % 2 == 0 else rng.randint(1, maxv))
print(n, q)
print(" ".join(map(str, a)))
print(" ".join(map(str, xs)))
