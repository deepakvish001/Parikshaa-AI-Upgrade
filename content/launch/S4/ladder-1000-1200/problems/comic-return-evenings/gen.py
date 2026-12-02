# Args: seed t maxn mode. Prints t test cases; each is n, then a permutation p[1..n].
# Size note: the statement allows the sum of n up to 10^5, so every test keeps t * maxn <= 10^5.
# Then the input is under 700 KB and the output (up to 10^5 answers of 6 digits) under 700 KB.
# Modes (the size of each case is maxn, except "varied"):
#   random   - a uniform random permutation
#   onecycle - all students form 1 loop (every answer is n)
#   identity - p[i] = i (every answer is 1)
#   swaps    - students paired off in swaps, plus 1 fixed point if n is odd (answers 2 and 1)
#   mixed    - loops of many different lengths, shuffled labels
#   varied   - each case has a random size 1..maxn and a random permutation
import random
import sys

args = sys.stdin.readline().split()
seed, t, maxn = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)


def from_cycles(n, lengths):
    labels = list(range(1, n + 1))
    rng.shuffle(labels)
    p = [0] * (n + 1)
    pos = 0
    for L in lengths:
        cyc = labels[pos:pos + L]
        pos += L
        for a in range(L):
            p[cyc[a]] = cyc[(a + 1) % L]
    return p[1:]


lines = [str(t)]
for _ in range(t):
    n = maxn if mode != "varied" else rng.randint(1, maxn)
    if mode == "onecycle":
        p = from_cycles(n, [n])
    elif mode == "identity":
        p = list(range(1, n + 1))
    elif mode == "swaps":
        p = from_cycles(n, [2] * (n // 2) + [1] * (n % 2))
    elif mode == "mixed":
        lengths, left = [], n
        while left > 0:
            L = min(left, rng.choice([1, 2, 3, 5, 8, rng.randint(1, max(1, n // 3))]))
            lengths.append(L)
            left -= L
        p = from_cycles(n, lengths)
    else:
        p = list(range(1, n + 1))
        rng.shuffle(p)
    lines.append(str(n))
    lines.append(" ".join(map(str, p)))
print("\n".join(lines))
