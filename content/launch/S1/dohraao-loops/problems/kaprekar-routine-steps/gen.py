# Args: seed mode. Prints one 4-digit number n (1000..9999) whose digits are not all the same.
# mode 0: any such n. mode 1: 3 equal digits and 1 other. mode 2: n with at least one 0 digit.
# mode 3: n = 1000. mode 4: n = 9998. mode 5: an n that needs 7 steps.
import random
import sys

args = sys.stdin.readline().split()
seed, mode = int(args[0]), int(args[1])
rng = random.Random(seed)


def ok(n):
    s = str(n)
    return 1000 <= n <= 9999 and s != s[0] * 4


def steps(n):
    k = 0
    while n != 6174:
        ds = sorted(str(n).rjust(4, "0"))
        n = int("".join(reversed(ds))) - int("".join(ds))
        k += 1
    return k


def pick():
    while True:
        if mode == 0:
            n = rng.randint(1000, 9999)
        elif mode == 1:
            a, b = rng.randint(0, 9), rng.randint(0, 9)
            ds = [a, a, a, b]
            rng.shuffle(ds)
            n = int("".join(map(str, ds)))
        elif mode == 2:
            ds = [rng.randint(0, 9) for _ in range(4)]
            ds[rng.randint(1, 3)] = 0
            n = int("".join(map(str, ds)))
        elif mode == 3:
            n = 1000
        elif mode == 4:
            n = 9998
        else:
            n = rng.randint(1000, 9999)
            if ok(n) and steps(n) != 7:
                continue
        if ok(n):
            return n


print(pick())
