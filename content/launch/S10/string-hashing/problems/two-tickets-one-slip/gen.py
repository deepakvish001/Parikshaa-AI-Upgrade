import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, kind = A[1], A[2], A[3]
def rand(letters):
    return "".join(rng.choice(letters) for _ in range(m))
if kind == "thue":
    one = "".join("ab"[bin(i).count("1") % 2] for i in range(m - 1))
    two = "".join("ba"[bin(i).count("1") % 2] for i in range(m - 1))
    words = [rng.choice([one, two]) + rng.choice("cdefgh") for _ in range(n)]
elif kind == "same":
    words = [rand("a")] * n
elif kind == "two":
    words = [rand("ab") for _ in range(n)]
elif kind == "near":
    root = rand("abc")
    words = []
    for _ in range(n):
        w = list(root)
        roll = rng.random()
        if roll < 0.4:
            w[rng.randrange(m)] = rng.choice("abc")
        elif roll < 0.8 and m > 1:
            i = rng.randrange(m - 1)
            w[i], w[i + 1] = w[i + 1], w[i]
        elif roll < 0.9:
            w[rng.randrange(m)] = rng.choice("abc")
            w[rng.randrange(m)] = rng.choice("abc")
        words.append("".join(w))
else:
    words = [rand("abcdefghijklmnopqrstuvwxyz") for _ in range(n)]
rng.shuffle(words)
print(n, m)
print("\n".join(words))
