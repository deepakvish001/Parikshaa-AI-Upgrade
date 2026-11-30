# Args: seed n k mode. Prints one test: n votes, one candidate name (1..10 lowercase letters) per line.
# k is the number of candidates in the pool (at most n is used).
# Modes:
#   random - votes spread at random over k candidates
#   tie    - every one of the k candidates gets the same number of votes (n is rounded down to fit), shuffled
#   tie2   - 2 candidates share the top count; the later-named one appears first in the slips
#   many   - every vote is a different name: all counts are 1, so the smallest name wins
#   single - one candidate gets every vote
#   long   - like random, with names of exactly 10 letters
import random
import string
import sys

args = sys.stdin.readline().split()
seed, n, k = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)


def pool(count, lo, hi):
    s = set()
    while len(s) < count:
        s.add("".join(rng.choice(string.ascii_lowercase) for _ in range(rng.randint(lo, hi))))
    return list(s)


if mode == "many":
    votes = pool(n, 1, 8)
elif mode == "single":
    votes = pool(1, 1, 6) * n
elif mode == "tie":
    k = max(1, min(k, n))
    names = pool(k, 1, 8)
    per = n // k
    votes = names * per
    rng.shuffle(votes)
elif mode == "tie2":
    k = max(3, min(k, n // 3))
    names = sorted(pool(k, 1, 8))
    top = n // 3
    lo, hi = names[0], names[1]
    rest = [rng.choice(names[2:]) for _ in range(n - 2 * top)]
    while rest and max(rest.count(x) for x in set(rest)) >= top:
        rest = rest[:-1]
    votes = [lo] * top + [hi] * top + rest
    rng.shuffle(votes)
    first = votes.index(hi)
    j = votes.index(lo)
    if j < first:
        votes[j], votes[first] = votes[first], votes[j]
else:
    names = pool(k, 10, 10) if mode == "long" else pool(k, 1, 8)
    votes = [rng.choice(names) for _ in range(n)]
print(len(votes))
print("\n".join(votes))
