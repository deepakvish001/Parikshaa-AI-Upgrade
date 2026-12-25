import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, k, kind = A[1], A[2], A[3]
abc = "abcdefghij"[:k]
LIMIT = 30000


def word(lo, hi, letters=abc):
    return "".join(rng.choice(letters) for _ in range(rng.randint(lo, hi)))


tag = word(n, n)
if kind == "mix":
    words = [word(1, 4) for _ in range(rng.randint(1, 6))]
    words = [w for w in words if len(w) > 1] or [word(2, 3)]
elif kind == "dead":
    words = [abc[-2] + c for c in abc] if k > 1 else ["aaa"]
    words += [word(2, 4) for _ in range(rng.randint(0, 3))]
    tag = "".join(rng.choice(abc[: max(1, k - 2)]) for _ in range(n))
elif kind == "rise":
    # only rising letters may follow each other, so no safe walk is longer than k
    words = [x + y for x in abc for y in abc if y <= x]
    tag = word(n, n, abc[:2])
elif kind == "clean":
    words = [word(3, 5) for _ in range(rng.randint(2, 8))]
    tag = "".join("ab"[i % 2 if k > 1 else 0] for i in range(n))
elif kind == "top":
    words = [word(2, 4)]
    tag = abc[-1] * n
elif kind == "front":
    words = ["b"] if rng.random() < 0.5 or k < 3 else ["b", "ca"]
    tag = "b" + "a" * (n - 1)
elif kind == "turn":
    words = ["ab"]
    tag = "a" * n
elif kind == "big":
    words, total = [], 0
    while len(words) < 10000 and total < LIMIT - 8:
        words.append(word(2 if rng.random() < 0.0005 else 6, 8))
        total += len(words[-1])
elif kind == "longword":
    words = [abc[0] * 15000, abc[0] * 3000 + abc[-1]]
    tag = "a" * n
elif kind == "nothing":
    words = list(abc[1:]) + ["a" * min(LIMIT // 2, n)]
    tag = "a" * n
elif kind == "tail":
    words = [abc[-1] * 2] + [abc[-2] * 50]
    tag = abc[-2] * n
else:
    words = [x for x in abc]
words = words[:10000]
print(n, k, len(words))
print(tag)
print("\n".join(words))
