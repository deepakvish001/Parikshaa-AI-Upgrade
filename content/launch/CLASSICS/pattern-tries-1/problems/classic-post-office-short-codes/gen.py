import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
def word(alpha, lo, hi):
    return "".join(rng.choice(alpha) for _ in range(rng.randint(lo, hi)))
def different(k, alpha, lo, hi):
    seen = {}
    for _ in range(k * 20):
        seen[word(alpha, lo, hi)] = True
        if len(seen) == k:
            break
    return list(seen)
if kind == "random":
    codes = different(rng.randint(1, 6), "abc", 1, 4)
    words = [word("abc", 1, 6) for _ in range(rng.randint(1, 10))]
elif kind == "nested":
    base = word("ab", 6, 6)
    codes = [base[:i] for i in rng.sample(range(1, 7), rng.randint(2, 4))]
    words = [base[:rng.randint(1, 6)] + word("ab", 0, 2) for _ in range(rng.randint(2, 8))]
elif kind == "partial":
    codes = different(rng.randint(1, 4), "ab", 3, 5)
    words = [rng.choice(codes)[:rng.randint(1, 4)] + word("abc", 0, 2) for _ in range(rng.randint(2, 8))]
elif kind == "inside":
    codes = different(rng.randint(1, 4), "abc", 2, 3)
    words = [word("abc", 1, 2) + rng.choice(codes) + word("abc", 0, 1) for _ in range(rng.randint(2, 8))]
elif kind == "large":
    codes = different(10000, "abcdefgh", 4, 10)
    words = [word("abcdefgh", 1, 6) for _ in range(50000)]
elif kind == "long":
    codes = different(99, "ab", 990, 999) + ["a" * 700 + "b"]
    words = ["a" * rng.randint(600, 999) + "b" + word("ab", 0, 3) for _ in range(190)]
elif kind == "order":
    codes = ["a" * i for i in range(400, 0, -1)]
    words = ["a" * rng.randint(1, 60) + word("bc", 0, 2) for _ in range(5000)]
else:
    codes = ["aaaaaaaa" + "".join("abcdefghij"[int(d)] for d in str(1000 + i)) for i in range(8000)]
    rng.shuffle(codes)
    words = ["aaaaaaaa" + word("abcdefghij", 1, 3) for _ in range(17000)]
print(len(codes))
print(*codes)
print(len(words))
print(*words)
