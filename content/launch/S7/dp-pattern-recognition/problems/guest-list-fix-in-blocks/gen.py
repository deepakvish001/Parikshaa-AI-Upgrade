# Args: seed, sizes..., [mode]. Modes for anti tests: same, apart, block, gapfee, lopsided
import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

if len(A) > 3:
    top, letters, mode = A[1], A[2], A[3]
    abc = "abcdefgh"[:letters]
    s = "".join(rng.choice(abc) for _ in range(top))
    r, o, e = 5, 3, 1
    if mode == "same":
        t = s
    elif mode == "apart":
        s = "".join(rng.choice("abcd") for _ in range(top))
        t = "".join(rng.choice("wxyz") for _ in range(top))
        r, o, e = 1000, rng.randint(1, 9), 1
    elif mode == "block":
        # one long block moves from the front to the back
        t = s[400:] + "".join(rng.choice("xy") for _ in range(400))
        r, o, e = 900, 1000, 2
    elif mode == "gapfee":
        t = "".join(x for x in s if rng.random() > 0.05)
        r, o, e = 1000, 1000, 1
    else:
        t = s[: rng.randint(1, 5)]
        s, t = (s, t) if rng.random() < 0.5 else (t, s)
        r, o, e = 7, 1000, 1000
    print(s)
    print(t)
    print(r, o, e)
    sys.exit()

top, letters = A[1], A[2]
n = rng.randint(1, top)
m = rng.randint(1, top)
if A[0] >= 40:
    n = m = top
abc = "abcdefgh"[:letters]
print("".join(rng.choice(abc) for _ in range(n)))
print("".join(rng.choice(abc) for _ in range(m)))
print(rng.randint(1, 9), rng.randint(1, 9), rng.randint(1, 4))
