import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

# Args: seed, then the sizes read below; or seed and a mode word:
#   blocks: the same short blocks in another order, large bonus
#   gaps: side by side in one routine only
#   period: two periodic routines shifted by one step
#   same: one letter only, the largest score
#   near: almost equal routines with a small bonus
if isinstance(A[1], str):
    mode = A[1]
    s = "".join(rng.choice("abc") for _ in range(1000))
    k = rng.randint(2, 9)
    if mode == "blocks":
        parts = [s[i : i + 8] for i in range(0, 1000, 8)]
        rng.shuffle(parts)
        t, k = "".join(parts), 1000
    elif mode == "gaps":
        t = "".join(ch + "z" for ch in s[:500])
    elif mode == "period":
        s, t, k = "ab" * 500, "ba" * 500, 1000
    elif mode == "same":
        s, t, k = "a" * 1000, "a" * rng.randint(900, 999), 1000
    else:
        t = "".join(ch if rng.random() < 0.8 else rng.choice("abc") for ch in s)
        k = 1
    print(s)
    print(t)
    print(k)
    sys.exit()

n, m, alpha, k = A[1], A[2], A[3], A[4]
letters = "abcdefghijklmnopqrstuvwxyz"[:alpha]
print("".join(rng.choice(letters) for _ in range(n)))
print("".join(rng.choice(letters) for _ in range(m)))
print(k)
