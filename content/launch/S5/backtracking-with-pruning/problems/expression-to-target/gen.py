# Args: seed t lo hi [tmode] [dmode]. Prints one test: t lines "s T", len(s) in lo..hi.
# tmode: hit (default; T is the value of a random valid expression of s, so there is an answer),
#        small (T in -100..100), far (T in -10^9..10^9, almost never reachable), zero (T = 0),
#        neg (like hit, but the value of the random expression is below 0 when possible).
# dmode: any (default, digits 0..9), nz (digits 1..9), low (digits 0..2, many zeros), same (one digit repeated).
import random
import sys

args = sys.stdin.readline().split()
seed, t, lo, hi = map(int, args[:4])
tmode = args[4] if len(args) > 4 else "hit"
dmode = args[5] if len(args) > 5 else "any"
rng = random.Random(seed)


def digits(n):
    if dmode == "nz":
        return "".join(rng.choice("123456789") for _ in range(n))
    if dmode == "low":
        return "".join(rng.choice("0012") for _ in range(n))
    if dmode == "same":
        return rng.choice("0123456789") * n
    return "".join(rng.choice("0123456789") for _ in range(n))


def random_value(s):
    """The value of a random expression of s with no leading zeros."""
    total, sign, num = 0, 1, int(s[0])
    for c in s[1:]:
        op = rng.choice(["", "+", "-"])
        if op == "" and num != 0:
            num = num * 10 + int(c)
        else:
            if op == "":
                op = rng.choice("+-")
            total += sign * num
            sign, num = (1 if op == "+" else -1), int(c)
    return total + sign * num


lines = [str(t)]
for _ in range(t):
    s = digits(rng.randint(lo, hi))
    if tmode == "small":
        T = rng.randint(-100, 100)
    elif tmode == "far":
        T = rng.randint(-10**9, 10**9)
    elif tmode == "zero":
        T = 0
    else:
        T = random_value(s)
        if tmode == "neg":
            for _ in range(200):
                if T < 0:
                    break
                T = random_value(s)
    lines.append(f"{s} {T}")
print("\n".join(lines))
