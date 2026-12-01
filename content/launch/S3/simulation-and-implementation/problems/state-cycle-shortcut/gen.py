# Args: seed T N kind kmode. Prints one input: T test cases, each with exactly N laddoos in all.
#   kind  - "rand": a random split of N into trays, in random order; "one": 1 tray of N;
#           "ones": N trays of 1; "cycle": a state that is already on its cycle (no tail),
#           shuffled; "few": 2 or 3 trays; "mix": a random kind for every test case
#   kmode - "small": k in 0..3N; "big": k of any size up to 10^18 (a random number of digits);
#           "top": k in the last 10^6 values up to 10^18, 10^18 itself first; "mix": any of these
import random
import sys

args = sys.stdin.readline().split()
seed, T, N = int(args[0]), int(args[1]), int(args[2])
kind, kmode = args[3], args[4]
rng = random.Random(seed)
assert 1 <= T <= 100 and 1 <= N <= 3000 and T * N <= 30000


def night(trays):
    new = [v - 1 for v in trays if v > 1] + [len(trays)]
    return tuple(sorted(new, reverse=True))


def split(total, parts_max):
    trays = []
    left = total
    while left:
        v = rng.randint(1, min(left, parts_max))
        trays.append(v)
        left -= v
    return trays


def make(kind):
    if kind == "rand":
        return split(N, rng.choice((2, 5, 20, N)))
    if kind == "one":
        return [N]
    if kind == "ones":
        return [1] * N
    if kind == "few":
        if N == 1:
            return [1]
        a = rng.randint(1, N - 1)
        rest = N - a
        if rest >= 2 and rng.random() < 0.5:
            b = rng.randint(1, rest - 1)
            return [a, b, rest - b]
        return [a, rest]
    state = tuple(sorted(split(N, rng.choice((3, N))), reverse=True))
    seen = set()
    while state not in seen:
        seen.add(state)
        state = night(state)
    for _ in range(rng.randint(0, 50)):
        state = night(state)
    trays = list(state)
    rng.shuffle(trays)
    return trays


lines = [str(T)]
for tc in range(T):
    kd = kind if kind != "mix" else rng.choice(("rand", "one", "ones", "cycle", "few"))
    km = kmode if kmode != "mix" else rng.choice(("small", "big", "top"))
    if km == "small":
        k = rng.randint(0, 3 * N)
    elif km == "big":
        k = rng.randint(0, 10 ** rng.randint(1, 18))
    else:
        k = 10**18 if tc == 0 else 10**18 - rng.randint(0, 10**6)
    trays = make(kd)
    lines.append(f"{len(trays)} {k}")
    lines.append(" ".join(map(str, trays)))
sys.stdout.write("\n".join(lines) + "\n")
