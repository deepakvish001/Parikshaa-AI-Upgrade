import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]


def word(L, ab="ab"):
    return "".join(rng.choice(ab) for _ in range(L))


def tm(L, flip=0):
    return "".join("ab"[(bin(i).count("1") + flip) % 2] for i in range(L))


def edit(s, times, ab):
    s = list(s)
    for _ in range(times):
        p = rng.randrange(len(s) + 1)
        op = rng.choice("ird s".replace(" ", ""))
        if op == "i":
            s.insert(p, rng.choice(ab))
        elif p < len(s) and op == "r":
            s[p] = rng.choice(ab)
        elif p < len(s) and op == "d" and len(s) > 1:
            del s[p]
        elif p + 1 < len(s):
            s[p], s[p + 1] = s[p + 1], s[p]
    return "".join(s)


N = 399000
if kind in ("small", "swaps", "one", "apart"):
    ab = {"small": "ab", "swaps": "abc", "one": "a", "apart": "abcd"}[kind]
    s = word(rng.randint(1, A[2]), ab)
    if kind == "apart":
        t = word(rng.randint(1, A[2]), ab)
    elif kind == "swaps":
        t = list(s)
        for p in range(0, len(t) - 1, 2):
            if rng.random() < 0.6:
                t[p], t[p + 1] = t[p + 1], t[p]
        t = edit("".join(t), rng.randint(0, 1), ab)
    else:
        t = edit(s, rng.randint(0, 4), ab)
    k = rng.choice([rng.randint(0, 4), 20])
elif kind in ("large", "over", "periodic"):
    ab = "abcdefgh"
    s = word(N, ab) if kind != "periodic" else "ab" * (N // 2)
    k = 500
    t = edit(s, {"large": A[2], "over": 700, "periodic": A[2]}[kind], ab if kind != "periodic" else "ab")
elif kind == "ends":
    s = word(N, "abc")
    t = s + word(A[2], "abc")
    k = 500
    if A[0] % 2:
        s, t = t, s
elif kind == "thue":
    tail = "c" * 8192
    s = "zz" + tm(A[2]) + tail
    t = "zz" + tm(A[2], 1) + tail
    k = 500
elif kind == "none":
    s, t, k = "a" * N, "b" * N, 500
print(k)
print(s)
print(t)
