# Args: seed n m alpha mode  (mode 0 random with small k, 1 random, 2 shuffled abc blocks,
#       3 shuffled abc blocks with the largest k)
#   or: seed mode n m  with mode "last" (k is exactly the number of tours), "past" (one more than
#       that), "middle" (half of it), "single" (one letter: many routes, one tour, k = 2),
#       "apart" (no shared city)
import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

if isinstance(A[1], str):
    mode, n, m = A[1], A[2], A[3]

    def tours(a, b):
        # number of different longest shared strings, capped at 10**12
        size = [[0] * (len(b) + 1) for _ in range(len(a) + 1)]
        for i in range(len(a) - 1, -1, -1):
            for j in range(len(b) - 1, -1, -1):
                size[i][j] = size[i + 1][j + 1] + 1 if a[i] == b[j] else max(size[i + 1][j], size[i][j + 1])

        def places(s):
            table = [{}]
            for i in range(len(s) - 1, -1, -1):
                table.append({**table[-1], s[i]: i})
            return table[::-1]

        na, nb = places(a), places(b)
        count = [[1] * (len(b) + 1) for _ in range(len(a) + 1)]
        for i in range(len(a) - 1, -1, -1):
            for j in range(len(b) - 1, -1, -1):
                if size[i][j]:
                    total = 0
                    for c, p in na[i].items():
                        q = nb[j].get(c)
                        if q is not None and size[p + 1][q + 1] + 1 == size[i][j]:
                            total += count[p + 1][q + 1]
                    count[i][j] = min(total, 10**12)
        return count[0][0]

    if mode == "single":
        a, b, k = "a" * n, "a" * m, 2
    elif mode == "apart":
        a, b, k = "ab" * (n // 2), "cd" * (m // 2), 1
    else:
        # n // 3 blocks, each with two cities in swapped order and then a fixed one, so the
        # number of tours is about 2 to the power of the number of blocks
        a, b = "", ""
        for _ in range(n // 3):
            x, y = rng.sample("abcdefghijklmnopqrstuvwxy", 2)
            a += x + y + "z"
            b += y + x + "z"
        total = tours(a, b)
        k = total if mode == "last" else total + 1 if mode == "past" else total // 2
    print(a)
    print(b)
    print(k)
    sys.exit()

n, m, alpha, mode = A[1], A[2], A[3], A[4]
letters = "abcdefghijklmnopqrstuvwxyz"[:alpha]
if mode >= 2:
    a = "".join("".join(rng.sample("abc", 3)) for _ in range(n // 3))
    b = "".join("".join(rng.sample("abc", 3)) for _ in range(m // 3))
else:
    a = "".join(rng.choice(letters) for _ in range(n))
    b = "".join(rng.choice(letters) for _ in range(m))
print(a)
print(b)
print(10**12 if mode == 3 else rng.randint(1, 4) if mode == 0 else rng.choice([1, 7, 1000, 10**6, 10**12]))
