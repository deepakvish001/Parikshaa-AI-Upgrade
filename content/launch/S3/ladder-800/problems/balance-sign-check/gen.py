# Args: seed t mode. Prints one test: t, then for each notebook a line "n m r" and a line
# with the n daily changes.
# Modes:
#   small - n from 1 to 8, changes from -12 to 12, m from 1 to 7 (the brute checks it)
#   mix   - about 80000 changes in all, up to 10^9 in size, m small or large
#   neg   - the balance stays mostly below 0, m from 2 to 20, r chosen so that some
#           negative balances are lucky (breaks "bal % m == r" in C++ and Java)
#   drift - large deposits only: the balance passes 2^31 - 1 (breaks an int balance)
#   drop  - large withdrawals only: the balance falls below -2^31
#   m1    - m = 1, r = 0: every day is lucky
#   one   - every notebook has n = 1
#   bigm  - m close to 10^9, r chosen from a real balance
# Every mode keeps the input under 1 MiB (at most 80000 changes of up to 11 characters).
import random
import sys

args = sys.stdin.readline().split()
seed, t = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "small"
rng = random.Random(seed)
LIM = 10 ** 9
BUDGET = 80000


def pick_r(ds, m):
    # Usually a remainder that some day really has, so the answer is not always 0.
    if rng.random() < 0.8:
        bal, seen = 0, []
        for d in ds:
            bal += d
            seen.append(bal % m)
        return rng.choice(seen)
    return rng.randrange(m)


notebooks = []
each = max(1, BUDGET // t)
for _ in range(t):
    if mode == "small":
        n = rng.randint(1, 8)
        ds = [rng.randint(-12, 12) for _ in range(n)]
        m = rng.randint(1, 7)
    elif mode == "one":
        ds = [rng.randint(-LIM, LIM)]
        m = rng.choice([1, 2, 7, rng.randint(1, LIM)])
    elif mode == "m1":
        n = rng.randint(1, each)
        ds = [rng.randint(-LIM, LIM) for _ in range(n)]
        m = 1
    elif mode == "drift":
        ds = [rng.randint(LIM - 10 ** 6, LIM) for _ in range(each)]
        m = rng.choice([3, 7, 10, 1000])
    elif mode == "drop":
        ds = [-rng.randint(LIM - 10 ** 6, LIM) for _ in range(each)]
        m = rng.choice([3, 7, 10, 1000])
    elif mode == "neg":
        n = max(2, each)
        ds = [rng.randint(-LIM, LIM // 3) if rng.random() < 0.9 else rng.randint(-20, 20)
              for _ in range(n)]
        m = rng.randint(2, 20)
    elif mode == "bigm":
        n = rng.randint(1, each)
        ds = [rng.randint(-LIM, LIM) for _ in range(n)]
        m = rng.randint(LIM - 1000, LIM)
    else:  # mix
        n = rng.randint(1, each)
        ds = [rng.randint(-LIM, LIM) for _ in range(n)]
        m = rng.choice([1, 2, 3, 5, 12, 1000, rng.randint(1, LIM)])
    r = 0 if m == 1 else pick_r(ds, m)
    notebooks.append((m, r, ds))
lines = [str(t)]
for m, r, ds in notebooks:
    lines.append(f"{len(ds)} {m} {r}")
    lines.append(" ".join(map(str, ds)))
print("\n".join(lines))
