# Args: seed n vmax mode. Prints one test: n, then the n passbook balances on 1 line.
# Size note: the stated limits are n <= 2 * 10^5 and |b[i]| <= 10^9, but 2 * 10^5 balances of 11 characters
# would be about 2.2 MB, far over the 900 KB input cap. So the tests with n near 2 * 10^5 keep the balances
# in -99..99 (at most 4 bytes each), the tests with 3-digit balances stop at about 1.5 * 10^5, and the tests
# with balances up to 10^9 in size stop at about 7.5 * 10^4.
# mode:
#   rand   - every balance uniform in -vmax..vmax (changes are mostly different)
#   walk   - a walk with steps from a small random set (a few changes repeat a lot)
#   tie    - the changes x and -x have exactly the same top count; x comes first, -x is the answer
#   abs    - the changes +d and -d are common, and a third change wins on its own
#            (catches comparing |change| instead of the change)
#   const  - every balance is the same (every change is 0)
#   arith  - every change is the same nonzero step (needs 2 * vmax >= n - 1 to stay in range)
#   swing  - the balances jump between -vmax and +vmax (changes of size 2 * vmax)
import random
import sys

args = sys.stdin.readline().split()
seed, n, vmax = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "rand"
rng = random.Random(seed)


def from_steps(steps):
    """Turn a list of n - 1 changes into n balances inside -vmax..vmax; a step that would leave
    the range is flipped to -step, so the walk bounces back."""
    v = [rng.randint(-vmax // 4, vmax // 4)]
    for s in steps:
        x = v[-1] + s
        if not -vmax <= x <= vmax:
            x = v[-1] - s
        if not -vmax <= x <= vmax:
            x = v[-1]
        v.append(x)
    return v


if mode == "rand":
    b = [rng.randint(-vmax, vmax) for _ in range(n)]
elif mode == "walk":
    k = rng.randint(2, 6)
    pool = [rng.randint(-max(1, vmax // 10), max(1, vmax // 10)) for _ in range(k)]
    b = from_steps([rng.choice(pool) for _ in range(n - 1)])
elif mode == "tie":
    # Blocks that go up and come back: (x, -x) or (z, -z). x > 0 is used in the first block and in about
    # a third of all blocks, so the changes x and -x tie for the top count; the z are spread over a wide
    # range so each of them is rare. The smaller change, -x, is the answer; x is seen first.
    m = n - 1
    x = rng.randint(1, max(1, vmax // 2))
    steps = []
    while len(steps) + 2 <= m:
        if not steps or rng.random() < 0.34:
            steps += [x, -x]
        else:
            z = rng.randint(1, vmax)
            if z == x:
                continue
            steps += [z, -z] if rng.random() < 0.5 else [-z, z]
    if len(steps) < m:
        steps.append(rng.randint(-vmax, vmax) // 2)
    b = [0]
    for st in steps:
        b.append(b[-1] + st)
elif mode == "abs":
    d = rng.randint(2, max(2, vmax // 10))
    e = rng.randint(1, d - 1)
    m = n - 1
    k = m // 4
    steps = [d, -d] * k + [e] * (k + max(1, m // 10))
    steps = (steps + [rng.randint(-vmax // 10, vmax // 10) for _ in range(m)])[:m]
    rng.shuffle(steps)
    b = from_steps(steps)
elif mode == "const":
    c = rng.randint(-vmax, vmax)
    b = [c] * n
elif mode == "arith":
    s = rng.choice([-1, 1]) * rng.randint(1, max(1, (2 * vmax) // max(1, n - 1)))
    start = -vmax if s > 0 else vmax
    b = [start + s * i for i in range(n)]
elif mode == "swing":
    b = [vmax if (i % 2 == 0) == (rng.random() < 0.9) else -vmax for i in range(n)]
else:
    raise SystemExit("unknown mode " + mode)

sys.stdout.write(f"{n}\n" + " ".join(map(str, b)) + "\n")
