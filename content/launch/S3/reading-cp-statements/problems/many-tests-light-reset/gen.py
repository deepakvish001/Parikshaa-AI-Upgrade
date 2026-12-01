# Args: seed t mode. Prints one test: t, then for each bus a line with n and a line
# with n stop codes.
# Modes:
#   small  - each bus has 1..8 tickets with stop codes 1..6 (the brute checks it; many ties)
#   repeat - buses of 1..6 tickets drawn from the same 10 stop codes, all above 1000, so a
#            count left over from an earlier bus spoils a later one
#   many   - every bus has exactly 1 ticket, stop codes 1..99999 (t up to 10^5)
#   big    - 2 * 10^5 tickets in all, split over t buses, stop codes 1..999
#   wide   - 10^5 tickets in all, split over t buses, stop codes anywhere in 1..10^6
#   top    - 10^5 tickets in all, split over t buses, stop codes 999990..10^6
#   same   - 2 * 10^5 tickets in all, split over t buses, every code 7
# (the code ranges keep every input under 1 MiB)
import random
import sys

TOP = 10 ** 6
args = sys.stdin.readline().split()
seed, t = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "small"
rng = random.Random(seed)


def split(total, parts):
    if parts == 1:
        return [total]
    cuts = sorted(rng.sample(range(1, total), parts - 1))
    return [b - a for a, b in zip([0] + cuts, cuts + [total])]


if mode in ("big", "same"):
    sizes = split(200000, t)
elif mode in ("wide", "top"):
    sizes = split(100000, t)
elif mode == "many":
    sizes = [1] * t
elif mode == "repeat":
    sizes = [rng.randint(1, 6) for _ in range(t)]
else:
    sizes = [rng.randint(1, 8) for _ in range(t)]
pool = rng.sample(range(1001, TOP + 1), 10)
lines = [str(t)]
for n in sizes:
    if mode == "small":
        vals = [rng.randint(1, 6) for _ in range(n)]
    elif mode == "repeat":
        vals = [rng.choice(pool) for _ in range(n)]
    elif mode == "many":
        vals = [rng.randint(1, 99999)]
    elif mode == "big":
        vals = [rng.randint(1, 999) for _ in range(n)]
    elif mode == "top":
        vals = [rng.randint(TOP - 10, TOP) for _ in range(n)]
    elif mode == "same":
        vals = [7] * n
    else:
        vals = [rng.randint(1, TOP) for _ in range(n)]
    lines.append(str(n))
    lines.append(" ".join(map(str, vals)))
print("\n".join(lines))
