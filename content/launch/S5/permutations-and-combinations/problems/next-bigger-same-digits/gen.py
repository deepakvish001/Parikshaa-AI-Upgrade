# Args: seed t dlo dhi mode. Prints one test: t numbers with dlo..dhi digits each
# (no leading zero; at most 10^18).
# Modes:
#   random  random digits
#   desc    digits in non-increasing order: the answer is -1
#   tail    a random head and a long non-increasing tail: the pivot is far to the left,
#           so the answer is far above n (aimed at counting up)
#   repeat  digits from a pool of 2 or 3 values, with zeros: equal digits next to the pivot
#   mixed   a mix of all of these
#   plateau the pivot digit and the next bigger digit both repeat in the tail (aimed at
#           < instead of <= when looking for the pivot or the swap digit)
#   high    18 digits, only the last few can move (aimed at reading n as a double)
import random
import sys

args = sys.stdin.readline().split()
seed, t, dlo, dhi = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)


def one(m):
    L = rng.randint(dlo, dhi)
    if m == "desc":
        d = sorted((rng.randint(0, 9) for _ in range(L)), reverse=True)
        if d[0] == 0:
            d[0] = rng.randint(1, 9)
            d.sort(reverse=True)
    elif m == "tail":
        h = rng.randint(1, max(1, L // 3))
        d = [rng.randint(0, 9) for _ in range(h)] + sorted((rng.randint(0, 9) for _ in range(L - h)), reverse=True)
    elif m == "repeat":
        pool = rng.sample(range(10), rng.choice([2, 3]))
        if 0 not in pool:
            pool[0] = 0
        d = [rng.choice(pool) for _ in range(L)]
    elif m == "plateau":
        p = rng.randint(1, 7)
        head = [rng.randint(1, 9) for _ in range(rng.randint(0, 3))]
        tail = [p + 1] * rng.randint(2, 4) + [p] * rng.randint(2, 4) + [rng.randint(0, p - 1) for _ in range(3)]
        d = (head + [p] + sorted(tail, reverse=True))[-L:]
    elif m == "high":
        d = [rng.randint(1, 9) for _ in range(14)] + rng.sample(range(10), 4)
    else:
        d = [rng.randint(0, 9) for _ in range(L)]
    if d[0] == 0:
        d[0] = rng.randint(1, 9)
    s = "".join(map(str, d))
    if int(s) > 10 ** 18:
        s = str(10 ** 18) if rng.random() < 0.5 else s[1:].lstrip("0") or "1"
    return s


print(t)
for _ in range(t):
    m = rng.choice(["random", "desc", "tail", "repeat"]) if mode == "mixed" else mode
    print(one(m))
