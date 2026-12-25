# Args: seed t maxlen lo hi [mode]. Prints t tests; each has costs a b in lo..hi and a bracket
# string of length 1..maxlen. The total length stays at most 8 * 10^5.
# Modes: random (default; any length, so some are odd);
#   even (only even lengths);
#   deep (the first test is "(((...)))" of length maxlen with a few brackets turned, so
#         removing "()" pairs again and again needs about maxlen / 2 rounds; the rest are small);
#   lonely (")))...(((" with random counts on each side);
#   nearly (a balanced string with a few brackets turned);
#   bothodd (after matching, an odd number of ')' and an odd number of '(' are left, so each
#         side must be rounded up on its own);
#   skew (one cost is 1..10 and the other is near hi, so swapping a and b shows).
import random
import sys

args = sys.stdin.readline().split()
seed, t, maxlen, lo, hi = map(int, args[:5])
mode = args[5] if len(args) > 5 else "random"
rng = random.Random(seed)
LIMIT = 800000


def balanced(n):
    # a random balanced string of even length n
    out, opened, left = [], 0, n // 2
    while len(out) < n:
        if left > 0 and (opened == 0 or rng.random() < 0.5):
            out.append("(")
            opened += 1
            left -= 1
        else:
            out.append(")")
            opened -= 1
    return out


def turn(chars, k):
    for _ in range(k):
        i = rng.randrange(len(chars))
        chars[i] = "(" if chars[i] == ")" else ")"
    return chars


tests = []
total = 0
for q in range(t):
    room = LIMIT - total - (t - q - 1)
    if mode == "deep" and q == 0:
        n = min(maxlen, room) // 2 * 2
        s = turn(["("] * (n // 2) + [")"] * (n // 2), rng.randint(0, 6))
    else:
        n = min(rng.randint(1, maxlen if mode != "deep" else 8), room)
        if mode in ("even", "nearly", "lonely") and n % 2 == 1:
            n = n - 1 if n > 1 else 2
        if mode in ("bothodd", "skew"):
            n = max(2, n - n % 2)
            # ")" * left + balanced + "(" * right, with left and right both odd
            left = rng.randrange(1, n, 2)
            right = rng.randrange(1, n - left + 1, 2)
            mid = n - left - right
            s = [")"] * left + balanced(mid - mid % 2) + ["("] * right
        elif mode == "lonely":
            c = rng.randint(0, n)
            s = [")"] * c + ["("] * (n - c)
        elif mode == "nearly":
            s = turn(balanced(n), rng.randint(0, max(1, n // 10)))
        else:
            s = [rng.choice("()") for _ in range(n)]
    total += len(s)
    a, b = rng.randint(lo, hi), rng.randint(lo, hi)
    if mode == "skew":
        a, b = rng.randint(1, 10), rng.randint(max(1, hi - 1000), hi)
        if rng.random() < 0.5:
            a, b = b, a
    tests.append(f"{a} {b}\n{''.join(s)}")
print(t)
print("\n".join(tests))
