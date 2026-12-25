import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
if kind == "thue":
    one = "".join("ab"[bin(i).count("1") % 2] for i in range(2048))
    two = "".join("ba"[bin(i).count("1") % 2] for i in range(2048))
    keys = one + "-" * 2048 + two + "-" * 2048
    keys += "a" * (n - len(keys))
elif kind == "letters":
    keys = "".join(rng.choice("aab") for _ in range(n))
elif kind == "same":
    keys = "".join(rng.choice("aaaa-") for _ in range(n))
elif kind == "deep":
    keys = "a" * (n - n // 20) + "".join(rng.choice("a-") for _ in range(n // 20))
elif kind == "blank":
    keys = "".join(rng.choice("ab---") for _ in range(n))
elif kind == "rewrite":
    word = "".join(rng.choice("ab") for _ in range(max(2, n // 10)))
    keys = ""
    while len(keys) < n:
        cut = rng.randint(1, len(word))
        keys += word + "-" * cut + "".join(rng.choice("ab") for _ in range(rng.randint(0, cut))) + "-" * rng.choice([0, len(word), cut])
    keys = keys[:n]
else:
    keys = "".join(rng.choice("ab-") for _ in range(n))
print(n, q)
print(keys)
def run():
    if kind in ("deep", "letters", "same") and n > 1000:
        return (rng.randint(1, n // 10), rng.randint(n - n // 10, n))
    if n > 1000 and rng.random() < 0.5:
        l = rng.randint(1, n)
        return (l, min(n, l + rng.randint(0, 3000)))
    a, b = rng.randint(1, n), rng.randint(1, n)
    return (min(a, b), max(a, b))
for _ in range(q):
    if kind == "thue":
        length = rng.choice([1024, 1536, 2048, 2048])
        print(1, length, 4097, 4096 + length)
    else:
        one = run()
        two = run()
        if rng.random() < 0.3:
            two = (one[0], rng.randint(one[0], n))
        print(*one, *two)
