import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, w, lo, hi, kind = A[1], A[2], A[3], A[4], A[5]
words = []
total = 0
for i in range(n):
    if kind == "full":
        length = rng.choice([w - 1, w, w + 1, max(1, w - 3), 1, 2])
    elif kind == "near":
        length = rng.choice([max(1, w - 4), max(1, w - 5), 1, 2])
    else:
        length = rng.randint(lo, hi)
    length = max(1, min(length, 3 * 10**5 - total - (n - i - 1)))
    total += length
    words.append("".join(rng.choice("ab" if kind != "abc" else "abcdefgh") for _ in range(length)))
print(n, w)
print(*words)
