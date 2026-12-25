import random
import sys

# Args: seed n m colours
#   or: seed mode n m ... (anti modes):
#   corner n m: one colour with regular odd patches that sit on the diagonal
#   specks n m: one colour with a few odd patches at random
#   blocks n m size: square blocks of two colours, side by side
#   stripes n m width: upright stripes of two colours
A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

if isinstance(A[1], str):
    mode, n, m = A[1:4]
    print(n, m)
    for i in range(n):
        if mode == "corner":
            row = "".join("b" if i % 7 == 0 and j % 7 == 0 else "a" for j in range(m))
        elif mode == "specks":
            row = "".join("b" if rng.random() < 0.001 else "a" for j in range(m))
        elif mode == "blocks":
            row = "".join("ab"[(i // A[4] + j // A[4]) % 2] for j in range(m))
        else:
            row = "".join("ab"[(j // A[4]) % 2] for j in range(m))
        print(row)
    sys.exit()

n, m, colours = A[1], A[2], A[3]
print(n, m)
for i in range(n):
    print("".join(rng.choice("abcdefghij"[:colours]) for _ in range(m)))
