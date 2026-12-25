import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
size = A[2]


def build(k, p, target, counter):
    me = counter[0]
    counter[0] += 1
    if k == 1:
        leaf = rng.choice("abcdefgh")
        return "(" + leaf + ")" if me == target else leaf
    cut = rng.randint(max(1, k // 4), max(1, k - max(1, k // 4)))
    cut = min(cut, k - 1)
    left = build(cut, p, target, counter)
    right = build(k - cut, p, target, counter)
    text = left + rng.choice("+-*/") + right
    if me == target:
        return "((" + text + "))"
    if me > 0 and rng.random() < p:
        return "(" + text + ")"
    return text


if kind == "clean":
    print(build(size, 0.7, -1, [0]))
elif kind == "one":
    print(build(size, 0.6, rng.randrange(2 * size - 1), [0]))
elif kind == "full":
    print("(" + build(size, 1.0, -1, [0]) + ")")
elif kind == "flat":
    print("+".join(rng.choice("ab") for _ in range(size)))
elif kind == "deepleft":
    print("(" * size + "a" + "+b)" * size)
elif kind == "deepright":
    print("(a*" * size + "b" + ")" * size)
elif kind == "deeplate":
    print("(" * size + "a" + "+b)" * size + "+((c-d))")
elif kind == "deepcore":
    print("(a*" * size + "((b+c))" + ")" * size)
else:
    print("(" * size + "a" + ")" * size)
