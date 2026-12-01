# Args: seed t k maxd mode spaces. Prints one test: "t", then t bill lines.
# Every line has k numbers (k >= 1) joined by the operators + - *. A number has up to maxd digits
# (maxd = 10 means numbers up to exactly 10^9). The generator keeps the 2 promises of the statement:
# in every term the product of the numbers other than 0 is at most 10^18, and the values of all terms
# added up without signs are at most 4 * 10^18.
# Size note: a line may have up to 6 * 10^5 characters, so the longest tests use 1-digit numbers with no
# spaces (k = 3 * 10^5 numbers on 1 line).
# mode (the operators and numbers):
#   rand  - every operator random among + - *
#   add   - only + and -
#   mul   - about 80% of the operators are *
#   ones  - every operator is * and every number is 1 (or 0 now and then): 1 long term (the slow idea's worst case)
#   prec  - pairs "a + b * c" / "a - b * c": evaluating left to right gives a different total
#   big   - terms like 10^9 * 10^9 = 10^18 and 99999 * 99999 * 99999: catches 32-bit ints
#   neg   - the first term is small and the rest are subtracted: the total is negative
#   zero  - many 0s inside products
# spaces:
#   none  - no spaces at all ("3*45+2*120-50")
#   one   - 1 space on both sides of every operator
#   rand  - 0 to 3 spaces between any 2 tokens, and also before the first and after the last token
import random
import sys

args = sys.stdin.readline().split()
seed, t, k, maxd = int(args[0]), int(args[1]), int(args[2]), int(args[3])
mode = args[4] if len(args) > 4 else "rand"
spaces = args[5] if len(args) > 5 else "one"
rng = random.Random(seed)
CAP = 10**18
BUDGET = 4 * 10**18
TOP = 10**9 if maxd >= 10 else 10**maxd - 1


def number(limit):
    # a random number in 0..min(TOP, limit); limit >= 1
    hi = min(TOP, limit)
    if mode == "big" and rng.random() < 0.7:
        return hi
    if mode == "zero" and rng.random() < 0.25:
        return 0
    d = rng.randint(1, len(str(hi)))
    return rng.randint(0, min(hi, 10**d - 1))


def ops_for(k):
    if mode == "add" or mode == "neg":
        ops = [rng.choice("+-") for _ in range(k - 1)]
        if mode == "neg":
            ops = ["-"] * (k - 1)
        return ops
    if mode == "mul" or mode == "zero":
        return [("*" if rng.random() < 0.8 else rng.choice("+-")) for _ in range(k - 1)]
    if mode == "ones":
        return ["*"] * (k - 1)
    if mode == "prec":
        return [("*" if i % 2 == 1 else rng.choice("+-")) for i in range(k - 1)]
    if mode == "big":
        return [("*" if rng.random() < 0.5 else rng.choice("+-")) for _ in range(k - 1)]
    return [rng.choice("+-*") for _ in range(k - 1)]


def line():
    ops = ops_for(k)
    used = 0          # values of the closed terms, added up without signs
    prod = 1          # product of the nonzero numbers of the current term
    termval = 0
    nums = []
    for i in range(k):
        if i > 0 and ops[i - 1] != "*":
            used += abs(termval)
            prod = 1
        room = (BUDGET - used) // max(1, prod)
        limit = max(1, min(CAP // prod, room))
        if mode == "ones":
            x = 0 if rng.random() < 0.001 else 1
        elif mode == "neg" and i == 0:
            x = rng.randint(0, 9)
        else:
            x = number(limit)
        if (BUDGET - used) < prod:      # no room left for anything but 0
            x = 0
        nums.append(x)
        if x:
            prod *= x
        termval = termval * x if (i > 0 and ops[i - 1] == "*") else x
    toks = [str(nums[0])]
    for i in range(1, k):
        toks.append(ops[i - 1])
        toks.append(str(nums[i]))
    if spaces == "none":
        return "".join(toks)
    if spaces == "one":
        return " ".join(toks)
    out = " " * rng.randint(0, 3)
    for j, tok in enumerate(toks):
        if j:
            out += " " * rng.randint(0, 3)
        out += tok
    return out + " " * rng.randint(0, 3)


sys.stdout.write(f"{t}\n" + "\n".join(line() for _ in range(t)) + "\n")
