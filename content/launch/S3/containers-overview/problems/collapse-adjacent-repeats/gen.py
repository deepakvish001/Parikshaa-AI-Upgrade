# Args: seed n mode. Prints one test.
# Modes:
#   small  - colours 1..3, so runs are short and colours come back often (for the brute force)
#   random - colours 1..99 chosen freely: almost every run has length 1
#   runs   - runs of length 1..50, each run a colour different from the run before
#   alt    - 98 and 99 in turn: every run has length 1 and a 2-digit colour (the longest output)
#   one    - every stitch has colour 77: 1 run of length n
#   few    - colours 1..2 chosen freely: many short runs
#   back   - short runs first, then 1 long run that fills the second half
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)


def runs_of(total, longest, colours):
    seq, last = [], 0
    while len(seq) < total:
        c = rng.randint(1, colours)
        while c == last:
            c = rng.randint(1, colours)
        seq.extend([c] * min(rng.randint(1, longest), total - len(seq)))
        last = c
    return seq


if mode == "small":
    seq = [rng.randint(1, 3) for _ in range(n)]
elif mode == "alt":
    seq = [98 if i % 2 == 0 else 99 for i in range(n)]
elif mode == "one":
    seq = [77] * n
elif mode == "few":
    seq = [rng.randint(1, 2) for _ in range(n)]
elif mode == "runs":
    seq = runs_of(n, 50, 99)
elif mode == "back":
    first = runs_of(n // 2, 3, 99)
    last = 50 if first[-1] != 50 else 51
    seq = first + [last] * (n - n // 2)
else:
    seq = [rng.randint(1, 99) for _ in range(n)]
print(n)
print(" ".join(map(str, seq)))
