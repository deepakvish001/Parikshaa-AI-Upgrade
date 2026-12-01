# Args: seed lo hi span [mode]. Prints "a b" with lo <= a <= hi, a <= b <= 10^9 and b - a <= span (span <= 10^5).
# Modes: any (default, b - a is random from 0 to span), fix (b - a is exactly span, cut at 10^9),
# pal (a is a palindrome near lo..hi), endpal (b is a palindrome).
import random
import sys

args = sys.stdin.readline().split()
seed, lo, hi, span = int(args[0]), int(args[1]), int(args[2]), int(args[3])
mode = args[4] if len(args) > 4 else "any"
rng = random.Random(seed)
LIM = 10 ** 9


def pal_near(x):
    s = str(x)
    h = s[: (len(s) + 1) // 2]
    p = int(h + h[: len(s) // 2][::-1])
    return p if p <= LIM else 999999999


a = rng.randint(lo, hi)
if mode == "pal":
    a = max(1, pal_near(a))
gap = span if mode == "fix" else rng.randint(0, span)
b = min(LIM, a + gap)
if mode == "endpal":
    p = pal_near(b)
    if a <= p <= a + span:
        b = p
if b < a:
    b = a
print(a, b)
