# Args: seed n maxid mode. Prints one test: "n", then the n votes (candidate numbers 1..maxid).
# Size note: the statement allows n up to 2 * 10^5 and numbers up to 10^9, but 2 * 10^5 numbers of
# 11 bytes would pass the 900 KB test cap. So the tests with n = 2 * 10^5 use maxid <= 999 (at most
# 4 bytes per vote), and the tests with numbers near 10^9 use n up to 7 * 10^4.
# Modes:
#   random   - every vote uniform in 1..maxid (with maxid >= 3 there is almost never a majority)
#   major    - 1 candidate gets exactly n // 2 + 1 votes (the smallest majority), shuffled
#   heavy    - 1 candidate gets about 3/4 of the votes, shuffled
#   half     - n is even and 1 candidate gets exactly n / 2 votes: no majority, the answer is -1
#   nearly   - 1 candidate gets exactly n // 2 votes (n odd or even): just short of a majority
#   late     - the majority votes (n // 2 + 1) all come at the end, after every other vote
#   early    - no majority, but the leader's votes come last, so Boyer-Moore ends on the leader
#   two      - only 2 candidates, split as evenly as possible (n even: a tie, -1)
#   same     - every vote is for 1 candidate
#   big      - every number in maxid - 9 .. maxid, 1 of them a majority
import random
import sys

args = sys.stdin.readline().split()
seed, n, maxid = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)


def other(avoid):
    while True:
        x = rng.randint(1, maxid)
        if x != avoid:
            return x


if mode in ("major", "heavy", "half", "nearly", "late", "big"):
    lo = max(1, maxid - 9) if mode == "big" else 1
    w = rng.randint(lo, maxid)
    if mode == "heavy":
        k = max(n // 2 + 1, (3 * n) // 4)
    elif mode in ("half", "nearly"):
        k = n // 2
    else:
        k = n // 2 + 1
    rest = [rng.randint(lo, maxid) for _ in range(n - k)]
    rest = [x if x != w else (lo if w != lo else lo + 1) for x in rest]
    if mode == "late":
        v = rest + [w] * k
    else:
        v = rest + [w] * k
        rng.shuffle(v)
elif mode == "early":
    w = rng.randint(1, maxid)
    k = n // 2
    v = [other(w) for _ in range(n - k)]
    rng.shuffle(v)
    v = v + [w] * k
elif mode == "two":
    a = rng.randint(1, maxid)
    b = other(a)
    v = [a] * ((n + 1) // 2) + [b] * (n // 2)
    rng.shuffle(v)
elif mode == "same":
    v = [rng.randint(1, maxid)] * n
else:
    v = [rng.randint(1, maxid) for _ in range(n)]
print(n)
print(" ".join(map(str, v)))
