# Args: seed n vmax mode. Prints one test: "n T", then the n prices a[1..n].
# Every input is small (at most 4000 numbers), far below the 900 KB cap.
# mode:
#   rand  - prices random in 1..vmax; T is the sum of 3 random different stalls (answer >= 1)
#   small - prices random in 1..vmax with vmax small; T random in 3..3*vmax (many triples)
#   mid   - prices random in 1..vmax; T = 3 * (vmax // 2), a sum near the middle (the most triples)
#   same  - every price is vmax; T = 3 * vmax (every triple works: n(n-1)(n-2)/6)
#   big   - prices random in 10^9 - vmax .. 10^9; T is the sum of 3 random stalls (near 3 * 10^9)
#   two   - prices are only x and y; T = 2x + y
#   none  - prices random in 1..vmax; T = 3 * vmax + 1 (no triple)
#   low   - prices random in 1..vmax; T = 2 (below every sum: no triple)
import random
import sys

args = sys.stdin.readline().split()
seed, n, vmax = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "rand"
rng = random.Random(seed)
B = 10**9


def triple_sum(a):
    if len(a) < 3:
        return rng.randint(3, 3 * B)
    i, j, k = rng.sample(range(len(a)), 3)
    return a[i] + a[j] + a[k]


if mode == "rand":
    a = [rng.randint(1, vmax) for _ in range(n)]
    T = triple_sum(a)
elif mode == "small":
    a = [rng.randint(1, vmax) for _ in range(n)]
    T = rng.randint(3, 3 * vmax)
elif mode == "mid":
    a = [rng.randint(1, vmax) for _ in range(n)]
    T = 3 * (vmax // 2)
elif mode == "same":
    a = [vmax] * n
    T = 3 * vmax
elif mode == "big":
    a = [rng.randint(B - vmax, B) for _ in range(n)]
    T = triple_sum(a)
elif mode == "two":
    x, y = rng.sample(range(1, vmax + 1), 2)
    a = [rng.choice((x, y)) for _ in range(n)]
    T = 2 * x + y
elif mode == "none":
    a = [rng.randint(1, vmax) for _ in range(n)]
    T = 3 * vmax + 1
elif mode == "low":
    a = [rng.randint(1, vmax) for _ in range(n)]
    T = 2
else:
    raise SystemExit("unknown mode " + mode)

sys.stdout.write(f"{n} {T}\n" + " ".join(map(str, a)) + "\n")
