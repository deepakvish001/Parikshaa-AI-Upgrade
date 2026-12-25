import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

k, m, total, kind = A[1], A[2], A[3], A[4]
abc = "abcdef"[:k]
TOP = 10**6
if kind in ("mix", "neg", "pos", "tiny", "dup"):
    words, left = [], total
    while len(words) < m and left > 0:
        w = "".join(rng.choice(abc) for _ in range(rng.randint(1, min(left, 4 if total < 20 else 9))))
        if kind == "dup" and words and rng.random() < 0.5 and len(words[0]) <= left:
            w = words[0]
        words.append(w)
        left -= len(w)
    lo, hi = {"mix": (-6, 6), "neg": (-9, -1), "pos": (0, 9), "tiny": (-1, 1), "dup": (-4, 5)}[kind]
    score = [rng.randint(lo, hi) for _ in words]
elif kind == "period":
    L = total - (1 if k > 1 else 0)
    words = ["a" + abc[-1] * (L - 1)] + ([abc[0]] if k > 1 else [])
    score = [TOP] + ([0] if k > 1 else [])
elif kind == "long":
    words = ["".join(rng.choice(abc) for _ in range(total - 2)), "a", abc[-1]]
    score = [TOP, -rng.randint(1, 3), -rng.randint(1, 3)]
elif kind == "rich":
    words = []
    i = 1
    while sum(map(len, words)) + i <= total:
        words.append("a" * i)
        i += 1
    score = [TOP] * len(words)
elif kind == "poor":
    words = [abc[i % k] for i in range(k)] + ["".join(rng.choice(abc) for _ in range(5)) for _ in range((total - k) // 5)]
    score = [-TOP + rng.randint(0, 3) for _ in words]
elif kind == "close":
    words = ["".join(rng.choice(abc) for _ in range(rng.randint(2, min(7, total)))) for _ in range(max(1, total // 7))]
    score = [rng.choice([TOP, -TOP, TOP - 1, 1 - TOP]) for _ in words]
else:
    words = [abc[0] * total]
    score = [-TOP]
print(k, len(words))
for w, s in zip(words, score):
    print(w, s)
