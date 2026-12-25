import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
ABC = "abc1"
def word(length):
    return "".join(rng.choice(ABC) for _ in range(length))
def gap():
    return " " * rng.choice([1, 1, 2, 3])
if kind == "one":
    text = " " * rng.randint(0, 3) + word(n) + " " * rng.randint(0, 3)
elif kind == "tiny":
    text = " ".join("a" for _ in range(n))
elif kind == "spaces":
    text = "a" + " " * (n - 2) + "b"
elif kind == "big":
    out, size = [], 0
    while size < n - 8:
        w = word(rng.randint(1, 5))
        g = gap()
        out.append(w + g)
        size += len(w) + len(g)
    text = "".join(out) + "z9"
else:
    text = gap().join(word(rng.randint(1, 4)) for _ in range(n))
    if kind == "edges":
        text = "  " + text + "   "
    elif kind == "start":
        text = rng.choice("abc") + "  " + text
print(text)
