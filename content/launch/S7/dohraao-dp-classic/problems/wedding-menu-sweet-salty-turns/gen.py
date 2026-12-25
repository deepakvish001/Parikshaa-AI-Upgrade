import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

# Args: seed n m k [mode]
# mode 0: random letters of k dishes per kind
# mode 1: both orders share a long salty run and a shorter taking-turns list
# mode 2: every dish is sweet, so the answer is 1
# mode 3: two long runs of one kind, mixed with a few of the other kind
# mode 4: the second order is only m dishes that take turns
n, m, k = A[1], A[2], A[3]
mode = A[4] if len(A) > 4 else 0
if mode == 1:
    run = "".join(rng.choice("abc") for _ in range(n * 6 // 10))
    turns = "".join(rng.choice("xy") + rng.choice("XY") for _ in range(n * 2 // 10))
    print(run + turns)
    print(turns + run[: m - len(turns)])
    sys.exit()
if mode == 2:
    for size in (n, m):
        print("".join(rng.choice("ABCDEFGHIJ"[:k]) for _ in range(size)))
    sys.exit()
if mode == 3:
    for size in (n, m):
        print("".join(rng.choice("ab") if rng.randrange(10) else rng.choice("AB") for _ in range(size)))
    sys.exit()
if mode == 4:
    short = "".join(rng.choice("abc") + rng.choice("ABC") for _ in range(m // 2))
    print("".join(rng.choice("abcABC") for _ in range(n)))
    print(short)
    sys.exit()
letters = "abcdefghij"[:k]
letters += letters.upper()
print("".join(rng.choice(letters) for _ in range(n)))
print("".join(rng.choice(letters) for _ in range(m)))
