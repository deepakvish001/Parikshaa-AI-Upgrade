# Args: seed n m letters k  (random routines)
#   or: seed mode n m  with mode "whole" (equal routines, k is the full length), "miss" (the same
#       with one step changed, so no block), "long" (equal routines, k = 7, one long block),
#       "short" (shared runs of k - 1 only), "pieces" (planted blocks of k to 2k - 1 steps)
import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

if isinstance(A[1], str):
    mode, n, m = A[1], A[2], A[3]
    az = "abcdefghijklmnopqrstuvwxyz"

    def word(size, letters=az):
        return "".join(rng.choice(letters) for _ in range(size))

    if mode == "whole":
        a = word(n)
        k, b = n, a[:m]
    elif mode == "miss":
        a = word(n)
        k, b = n, a[:n // 2] + ("a" if a[n // 2] != "a" else "b") + a[n // 2 + 1:]
    elif mode == "long":
        a = word(n)
        k, b = 7, a[:m]
    else:
        k = 6
        a, b = "", ""
        while len(a) < n and len(b) < m:
            size = k - 1 if mode == "short" else rng.randint(k, 2 * k - 1)
            piece = word(size, az[:20])
            a += piece + word(rng.randint(1, 3), "uvw")
            b += piece + word(rng.randint(1, 3), "xyz")
        a, b = a[:n], b[:m]
    print(k)
    print(a)
    print(b)
    sys.exit()

n, m, letters, k = A[1], A[2], A[3], A[4]
print(k)
for size in (n, m):
    print("".join(rng.choice("abcdefghijklmnopqrstuvwxyz"[:letters]) for _ in range(size)))
