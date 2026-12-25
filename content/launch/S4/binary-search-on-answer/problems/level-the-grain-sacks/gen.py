# Args: seed n mode V. Prints one test: "n", then n sack weights in 0..V.
# Size note: the stated limits are n <= 2 * 10^5 and weights up to 10^9. 2 * 10^5 weights of 10 digits do not fit in
# 1 test under 900 KB, so the test with n = 2 * 10^5 uses weights of at most 2 digits, the tests with weights near
# 10^9 have n <= 7 * 10^4, and the other large tests use weights below 10^5 (at most 6 digits).
# mode:
#   rand   - every weight uniform in 0..V
#   back   - light sacks near the door, heavy ones near the back wall: a lot of grain is carried a long way
#   front  - heavy sacks near the door: the answer is set by an early prefix, often by sack 1 itself
#   spikes - mostly empty sacks with a few full ones of weight V
#   inc    - weights grow towards the back (plus noise)
#   dec    - weights shrink towards the back (plus noise): the answer is often a[1]
#   equal  - every weight is V
#   last   - all sacks empty except the one at the back wall (V): the answer is V / n rounded up
#   mid    - 1 block of V kilo sacks in the middle, the rest empty: a middle prefix sets the answer
#   high   - every weight in V/2..V, with one random prefix of light sacks: a large answer far above 0
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "rand"
V = int(args[3]) if len(args) > 3 else 10**9
rng = random.Random(seed)

if mode == "rand":
    a = [rng.randint(0, V) for _ in range(n)]
elif mode == "back":
    a = [rng.randint(0, V // 10) if i < n // 2 else rng.randint(V // 2, V) for i in range(n)]
elif mode == "front":
    a = [rng.randint(V // 2, V) if i < max(1, n // 10) else rng.randint(0, V // 10) for i in range(n)]
elif mode == "spikes":
    a = [V if rng.random() < 0.05 else 0 for _ in range(n)]
    a[rng.randrange(n)] = V
elif mode == "inc":
    a = [min(V, V * i // max(1, n - 1) + rng.randint(0, max(1, V // 20))) for i in range(n)]
elif mode == "dec":
    a = [min(V, V * (n - 1 - i) // max(1, n - 1) + rng.randint(0, max(1, V // 20))) for i in range(n)]
elif mode == "last":
    a = [0] * (n - 1) + [V]
elif mode == "mid":
    a = [0] * n
    start = rng.randint(n // 3, n // 2)
    for i in range(start, start + max(1, n // 10)):
        a[i] = V
elif mode == "equal":
    a = [V] * n
elif mode == "high":
    cut = rng.randint(0, n // 3)
    a = [rng.randint(0, V // 100) if i < cut else rng.randint(V // 2, V) for i in range(n)]
else:
    raise SystemExit("unknown mode " + mode)

sys.stdout.write(f"{n}\n" + " ".join(map(str, a)) + "\n")
