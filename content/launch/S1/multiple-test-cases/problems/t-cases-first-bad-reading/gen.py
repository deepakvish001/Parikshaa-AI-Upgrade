# Args: seed tlo thi nlo nhi mode. Prints T (tlo..thi), then for each machine a line with n (nlo..nhi,
# cut down so that the sum of n stays at most 200000) and a line with n readings.
# Safe readings are 1..1000, bad ones 1001..10^9.
# mode 0: all safe, but with chance 3/4 one random place is bad, and after it about 1 in 3 readings is bad too.
# mode 1: no bad reading at all. mode 2: only the last reading is bad.
# mode 3: the first reading is bad, and so is about half of the rest.
# mode 4: every reading anywhere in 1..10^9 (so most are bad).
import random
import sys

args = sys.stdin.readline().split()
seed, tlo, thi, nlo, nhi, mode = (int(x) for x in args[:6])
rng = random.Random(seed)
t = rng.randint(tlo, thi)
budget = 200000
lines = [str(t)]


def safe():
    return rng.randint(1, 1000)


def bad():
    return rng.choice([1001, rng.randint(1001, 5000), rng.randint(1001, 1000000000)])


for i in range(t):
    n = min(rng.randint(nlo, nhi), budget - (t - i - 1))
    budget -= n
    if mode == 0:
        vals = [safe() for _ in range(n)]
        if rng.random() < 0.75:
            k = rng.randint(0, n - 1)
            vals[k] = bad()
            for j in range(k + 1, n):
                if rng.random() < 0.33:
                    vals[j] = bad()
    elif mode == 1:
        vals = [safe() for _ in range(n)]
    elif mode == 2:
        vals = [safe() for _ in range(n - 1)] + [bad()]
    elif mode == 3:
        vals = [bad()] + [bad() if rng.random() < 0.5 else safe() for _ in range(n - 1)]
    else:
        vals = [rng.randint(1, 1000000000) for _ in range(n)]
    lines.append(str(n))
    lines.append(" ".join(map(str, vals)))
print("\n".join(lines))
