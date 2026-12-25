import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

# Args: seed kind size. Extra kinds aimed at near-miss solutions: dups, retry, empty, prefix, ones.
kind, size = A[1], A[2]

if kind in ("dups", "retry", "empty", "prefix", "ones"):
    if kind == "dups":
        p, labels = "a*b", ["ab"] * (size // 4) + ["aab"] * (size // 6)
    elif kind == "retry":
        p = "*aab*ab"
        labels = ["".join(rng.choice("aab") for _ in range(rng.randint(1, 12))) + rng.choice(["ab", "aba", "aabab"]) for _ in range(size // 20)]
    elif kind == "empty":
        p = "**a*?**b**"
        labels = [rng.choice(["acb", "ab", "aab", "abb", "ba"]) for _ in range(size // 4)]
    elif kind == "prefix":
        p = "ab?"
        labels = [rng.choice(["abc", "abcd", "xabc", "ab", "abca"]) for _ in range(size // 5)]
    else:
        p = "*?*"
        labels = [rng.choice("abc") for _ in range(size)]
    print(p)
    print(len(labels))
    print("\n".join(labels))
    sys.exit()

if kind == "stars":
    print("*a*a*a*a*a*a*b")
    print(size // 200)
    for _ in range(size // 200):
        print("a" * 200)
else:
    letters = "ab"
    if kind == "small":
        print("".join(rng.choice("ab?**") for _ in range(rng.randint(1, size))))
        k = rng.randint(1, 8)
        print(k)
        for _ in range(k):
            print("".join(rng.choice(letters) for _ in range(rng.randint(1, size + 1))))
    else:
        print("".join(rng.choice("aaab?*") for _ in range(100)))
        width = size
        print(20000 // width)
        for _ in range(20000 // width):
            print("".join(rng.choice("aaaab") for _ in range(width)))
