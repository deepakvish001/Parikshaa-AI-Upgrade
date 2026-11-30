# Args: seed tlo thi nlo nhi mode. Prints T (tlo..thi), then for each round a line with n (nlo..nhi,
# cut down so that the sum of n stays at most 100000) and a line with n numbers in 1..10^18.
# mode 0: numbers anywhere in 1..10^18. mode 1: small numbers in 1..1000.
# mode 2: numbers with many 9s (and some 10^18). mode 3: a random length from 1 to 18 digits, then random digits.
import random
import sys

args = sys.stdin.readline().split()
seed, tlo, thi, nlo, nhi, mode = (int(x) for x in args[:6])
rng = random.Random(seed)
t = rng.randint(tlo, thi)
budget = 100000
lines = [str(t)]


def one():
    if mode == 0:
        return rng.randint(1, 10 ** 18)
    if mode == 1:
        return rng.randint(1, 1000)
    if mode == 2:
        if rng.random() < 0.1:
            return 10 ** 18
        k = rng.randint(1, 18)
        digits = [rng.choice("9999998") for _ in range(k)]
        return int("".join(digits))
    k = rng.randint(1, 18)
    first = str(rng.randint(1, 9))
    return int(first + "".join(str(rng.randint(0, 9)) for _ in range(k - 1)))


for i in range(t):
    n = min(rng.randint(nlo, nhi), budget - (t - i - 1))
    budget -= n
    lines.append(str(n))
    lines.append(" ".join(str(one()) for _ in range(n)))
print("\n".join(lines))
