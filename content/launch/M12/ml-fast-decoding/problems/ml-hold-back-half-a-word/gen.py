import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, size, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    if kind == "full":
        stops = ["".join(rng.choice("abc") for _ in range(rng.randint(17, 20))) for _ in range(5)]
        n = size
        pieces = []
        for _ in range(n):
            if rng.random() < 0.1:
                s = rng.choice(stops)
                pieces.append(s[:rng.randint(1, 6)])
            else:
                pieces.append("".join(rng.choice("abcd_") for _ in range(rng.randint(1, 3))))
        pieces[-1] += stops[0] + "tail"
    elif kind == "same":
        n = size
        stops = ["a" * 19 + "b", "a" * 12 + "c", "bab", "a" * 18 + "d", "ca"]
        pieces = ["a" * rng.randint(1, 3) for _ in range(n)]
        pieces.append("e")
        n += 1
    else:
        letters = {"two": "ab", "three": "abc", "words": "END_no"}[kind]
        m = rng.randint(1, 5)
        if kind == "words":
            stops = [rng.choice(["END", "_END", "END_", "no_no", "NO", "o_E"]) for _ in range(m)]
        else:
            stops = ["".join(rng.choice(letters) for _ in range(rng.randint(2, 7))) for _ in range(m)]
        n = rng.randint(1, size)
        pieces = []
        for _ in range(n):
            if rng.random() < 0.5:
                s = rng.choice(stops)
                pieces.append(s[:rng.randint(1, max(1, len(s) - 1))])
            else:
                pieces.append("".join(rng.choice(letters) for _ in range(rng.randint(1, 4))))
    out += ["%d %d" % (n, len(stops)), " ".join(pieces), " ".join(stops)]
print("\n".join(out))
