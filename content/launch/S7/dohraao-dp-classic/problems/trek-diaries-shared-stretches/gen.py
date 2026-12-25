import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

# Args: [seed, aim] builds a targeted anti test. aim is one of:
#   same    : equal diaries, the whole length counts though it is no multiple of k
#   nothing : no common letter, the answer is 0
#   short   : every shared run has length k - 1, so nothing can be picked
#   swapped : two long blocks in opposite order, only one can be used
#   odd     : shared runs of length 2k - 1 with a different letter between them
#   lopside : one diary of one letter against a long one
if isinstance(A[1], str):
    aim = A[1]
    n = 500
    base = "".join(rng.choice("rsgmwpqt") for _ in range(n))
    if aim == "same":
        k, a, b = 7, base, base
    elif aim == "nothing":
        k, a = 1, "".join(rng.choice("rsgm") for _ in range(n))
        b = "".join(rng.choice("wpqt") for _ in range(n))
    elif aim == "short":
        k = 6
        a = "".join("rsgmw" + "u" for _ in range(80))
        b = "".join("rsgmw" + "v" for _ in range(80))
    elif aim == "swapped":
        k, a, b = 10, base, base[260:] + base[:260]
    elif aim == "odd":
        k = 4
        a = "".join(base[i:i + 7] + "u" for i in range(0, 434, 7))
        b = "".join(base[i:i + 7] + "v" for i in range(0, 434, 7))
    else:
        k, a, b = 1, rng.choice("rs"), base
    print(k)
    print(a)
    print(b)
    sys.exit(0)

k, n, m, letters = A[1], A[2], A[3], "rsgmwpqtuv"[:A[4]]
a = "".join(rng.choice(letters) for _ in range(n))
if A[5]:
    b = []
    while len(b) < m:
        start = rng.randrange(n)
        b += list(a[start:start + rng.randint(1, 2 * k + 1)]) + [rng.choice(letters)]
    b = "".join(b[:m])
else:
    b = "".join(rng.choice(letters) for _ in range(m))
print(k)
print(a)
print(b)
