# Args: seed n m k  (random lists over the first k dishes, random scores)
#   or: seed mode n m  with mode "tasty" (one dish worth far more, listed in long runs),
#       "turns" (abab against baba), "runs" (long runs of a few dishes), "one" (a single dish),
#       "even" (all scores equal over two dishes)
import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

if isinstance(A[1], str):
    mode, n, m = A[1], A[2], A[3]
    az = "abcdefghijklmnopqrstuvwxyz"

    def runs(size, letters):
        out = ""
        while len(out) < size:
            out += rng.choice(letters) * rng.randint(2, 30)
        return out[:size]

    score = [1] * 26
    if mode == "tasty":
        score[0] = 1000
        a, b = runs(n, "abc"), runs(m, "abc")
    elif mode == "turns":
        score[0], score[1] = 999, 1000
        a, b = ("ab" * n)[:n], ("ba" * m)[:m]
    elif mode == "runs":
        score = [rng.randint(1, 1000) for _ in range(26)]
        a, b = runs(n, az[:5]), runs(m, az[:5])
    elif mode == "one":
        score[25] = 1000
        a, b = "z" * n, "z" * m
    else:
        a = "".join(rng.choice("ab") for _ in range(n))
        b = "".join(rng.choice("ab") for _ in range(m))
    print(*score)
    print(a)
    print(b)
    sys.exit()

n, m, k = A[1], A[2], A[3]
print(*[rng.randint(1, rng.choice([3, 1000])) for _ in range(26)])
for size in (n, m):
    print("".join(rng.choice("abcdefghijklmnopqrstuvwxyz"[:k]) for _ in range(size)))
