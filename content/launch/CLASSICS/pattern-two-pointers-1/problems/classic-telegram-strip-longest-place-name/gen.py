import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, k, kind = A[1], A[2], A[3]
abc = "abc" if kind != "wide" else "abcdefghijklmnopqrstuvwxyz"
s = "".join(rng.choice(abc) for _ in range(n))
if kind == "one":
    s = "a" * n


def sub(size):
    size = min(size, len(s), 100)
    return "".join(s[i] for i in sorted(rng.sample(range(len(s)), size)))


words = []
top = min(100, n)
for i in range(k):
    if kind == "none":
        words.append("".join(rng.choice("xyz") for _ in range(rng.randint(1, top))))
    elif kind == "tie":
        words.append(sub(max(1, top // 2)))
    elif kind == "near":
        w = sub(rng.randint(1, top))
        if len(w) > 1 and i % 3:
            w = w[1:] + w[0]
        words.append(w)
    elif kind == "long":
        w = sub(top - 1) if top > 1 else ""
        words.append((w + rng.choice("abz"))[:100])
    elif kind == "one":
        words.append("a" * rng.randint(1, 100) if i % 2 else "a" * rng.randint(1, 99) + "b")
    else:
        pick = rng.random()
        if pick < 0.6:
            words.append(sub(rng.randint(1, top)))
        else:
            words.append("".join(rng.choice(abc) for _ in range(rng.randint(1, top))))
print(s)
print(k)
print("\n".join(words))
