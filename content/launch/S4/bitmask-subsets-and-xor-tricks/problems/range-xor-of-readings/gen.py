# Args: seed n q maxv mode. Prints one test: n, the n readings (0..maxv), q, then q lines "l r".
# Size note: the statement allows n and q up to 10^5 and readings up to 2^30 - 1, but 10^5
# readings of 11 bytes plus 10^5 questions of up to 14 bytes would pass the 900 KB test cap.
# So the tests with n = 10^5 use maxv = 99 (at most 3 bytes per reading) and q = 3 * 10^4,
# and the tests with readings up to 2^30 - 1 use n and q up to 3 * 10^4.
# Modes for the readings:
#   random - uniform in 0..maxv
#   same   - every reading is the same value (blocks of even length XOR to 0)
#   pow    - every reading is a power of two up to maxv
#   pairs  - the first half repeated, so the whole log XORs to 0
# Modes for the questions (a second word, default "any"):
#   any    - uniform l <= r
#   whole  - about half the questions are 1 n (the rest is empty)
#   single - l = r
#   ends   - l = 1 or r = n
import random
import sys

args = sys.stdin.readline().split()
seed, n, q, maxv = int(args[0]), int(args[1]), int(args[2]), int(args[3])
mode = args[4] if len(args) > 4 else "random"
qmode = args[5] if len(args) > 5 else "any"
rng = random.Random(seed)

if mode == "same":
    v = rng.randint(1, maxv)
    a = [v] * n
elif mode == "pow":
    top = max(0, maxv.bit_length() - 1)
    a = [1 << rng.randint(0, top) for _ in range(n)]
elif mode == "pairs":
    half = [rng.randint(0, maxv) for _ in range((n + 1) // 2)]
    a = (half + half)[:n]
    if n % 2 == 1:
        a[-1] = 0
else:
    a = [rng.randint(0, maxv) for _ in range(n)]

qs = []
for _ in range(q):
    if qmode == "whole" and rng.random() < 0.5:
        l, r = 1, n
    elif qmode == "single":
        l = r = rng.randint(1, n)
    elif qmode == "ends":
        if rng.random() < 0.5:
            l, r = 1, rng.randint(1, n)
        else:
            l, r = rng.randint(1, n), n
    else:
        l, r = sorted((rng.randint(1, n), rng.randint(1, n)))
    qs.append(f"{l} {r}")
print(n)
print(" ".join(map(str, a)))
print(q)
print("\n".join(qs))
