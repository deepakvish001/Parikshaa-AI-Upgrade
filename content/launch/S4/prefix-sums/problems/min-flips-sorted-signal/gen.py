# Args: seed t total mode. Prints one test: t, then t strips (a line with n, a line with the
# strip). The t lengths add up to total (each at least 1). Modes:
#   random  - each strip has its own chance of '1', from 0 to 1
#   half    - every light is '0' or '1' with chance 1/2 (answers near n/2)
#   sorted  - already 0...01...1 (answer 0), sometimes all red or all green
#   noisy   - a sorted strip with a few lights flipped (small answers, best cut in the middle)
#   reverse - 1...10...0 (the answer is min(ones, zeros), at cut 0 or cut n)
#   zeros   - all '0' (answer 0 only at cut n)
#   ones    - all '1' (answer 0 only at cut 0)
#   edgebest- mostly red with a few green near the start, or the mirror: the best cut is 0 or n
#   alt     - 0101... or 1010...
#   equal   - all t strips have the same length
import random
import sys

args = sys.stdin.readline().split()
seed, t, total = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)

if mode == "equal":
    lens = [total // t] * t
    for i in range(total - sum(lens)):
        lens[i] += 1
else:
    cuts = sorted(rng.sample(range(1, total), t - 1)) if t > 1 else []
    lens = [b - a for a, b in zip([0] + cuts, cuts + [total])]


def strip(n):
    m = mode
    if m == "equal":
        m = rng.choice(["random", "noisy", "half", "edgebest"])
    if m == "random":
        p = rng.random()
        return "".join("1" if rng.random() < p else "0" for _ in range(n))
    if m == "half":
        return "".join(rng.choice("01") for _ in range(n))
    if m == "sorted":
        z = rng.choice([0, n, rng.randint(0, n)])
        return "0" * z + "1" * (n - z)
    if m == "noisy":
        z = rng.randint(0, n)
        a = ["0"] * z + ["1"] * (n - z)
        for _ in range(rng.randint(0, max(1, n // 20))):
            i = rng.randrange(n)
            a[i] = "1" if a[i] == "0" else "0"
        return "".join(a)
    if m == "reverse":
        o = rng.randint(0, n)
        return "1" * o + "0" * (n - o)
    if m == "zeros":
        return "0" * n
    if m == "ones":
        return "1" * n
    if m == "edgebest":
        base, other = ("0", "1") if rng.random() < 0.5 else ("1", "0")
        a = [base] * n
        for _ in range(rng.randint(1, max(1, n // 10))):
            a[rng.randrange(n)] = other
        return "".join(a)
    if m == "alt":
        first = rng.choice("01")
        return "".join(first if i % 2 == 0 else ("1" if first == "0" else "0") for i in range(n))
    raise SystemExit("unknown mode " + mode)


lines = [str(t)]
for n in lens:
    lines.append(str(n))
    lines.append(strip(n))
sys.stdout.write("\n".join(lines) + "\n")
