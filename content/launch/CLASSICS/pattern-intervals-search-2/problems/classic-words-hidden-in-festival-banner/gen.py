import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
n, q, letters = A[2], A[3], A[4]
abc = "abcdefghijklmnopqrstuvwxyz"[:letters]
if kind == "rare":
    banner = "a" * (n - 1) + "b"
    words = [rng.choice(["ac", "c", "bb", "ba", "ab", "aab"]) for _ in range(q)]
elif kind == "blocks":
    banner = "".join(c * (n // letters) for c in abc) or abc[0]
    words = ["".join(sorted(rng.choice(abc) for _ in range(3))) for _ in range(q)]
    words = [w if i % 2 else w[::-1] for i, w in enumerate(words)]
else:
    banner = "".join(rng.choice(abc) for _ in range(n))
    words = []
    room = 100000 // q
    for i in range(q):
        size = rng.randint(1, max(1, min(room, 8 if n < 100 else room)))
        if i % 2 == 0 and n >= 1:
            picks = sorted(rng.sample(range(n), min(size, n)))
            w = "".join(banner[p] for p in picks)
            if i % 4 == 0:
                w += rng.choice(abc) if len(w) < room else ""
        else:
            w = "".join(rng.choice(abc) for _ in range(size))
        words.append(w)
print(banner)
print(q)
print("\n".join(words))
