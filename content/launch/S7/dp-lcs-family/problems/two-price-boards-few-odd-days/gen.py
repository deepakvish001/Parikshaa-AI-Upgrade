# Args: seed n m letters k  (random boards)
#   or: seed mode n m  with mode "late" (a shared stretch at the end of the first and the start of
#       the second), "early" (the mirror of that), "never" (no day agrees, k = 7), "spare" (k is
#       larger than the odd days), "single" (one day against a long board)
import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

if isinstance(A[1], str):
    mode, n, m = A[1], A[2], A[3]

    def word(size, letters="uds"):
        return "".join(rng.choice(letters) for _ in range(size))

    if mode in ("late", "early"):
        k = 5
        part = word(400)
        other = list(part)
        for at in rng.sample(range(400), k):
            other[at] = rng.choice([x for x in "uds" if x != other[at]])
        a, b = word(n - 400) + part, "".join(other) + word(m - 400)
        if mode == "early":
            a, b = b, a
    elif mode == "never":
        k, a, b = 7, "u" * n, word(m, "ds")
    elif mode == "spare":
        k, a, b = 1500, word(n), word(m)
    else:
        k, a, b = 0, "s", word(m - 1, "ud") + "s"
    print(k)
    print(a)
    print(b)
    sys.exit()

n, m, letters, k = A[1], A[2], A[3], A[4]
print(k)
for size in (n, m):
    print("".join(rng.choice("uds"[:letters]) for _ in range(size)))
