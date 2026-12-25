import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, kind = A[1], A[2], A[3]
abc = "abcdefghijklmnopqrstuvwxyz"


def word(k, letters):
    return "".join(rng.choice(letters) for _ in range(k))


if kind == "two":
    a, b = word(n, "ab"), word(m, "ab")
elif kind == "three":
    a, b = word(n, "abc"), word(m, "abc")
elif kind == "apart":
    a, b = word(n, "abc"), word(m, "xyz")
elif kind == "partly":
    a, b = word(n, "abcd"), word(m, "cdef")
elif kind == "same":
    a = word(n, "abc")
    b = a[:m]
elif kind == "all_a":
    a, b = "a" * n, "a" * m
elif kind == "a_only_in_b":
    a, b = "a" * n, word(m, "ab")
elif kind == "period":
    p = word(rng.randint(2, 4), "abc")
    a = (p * n)[:n]
    b = (p[1:] + p) * m
    b = b[:m]
elif kind == "reverse":
    a = word(n, "abc")
    b = a[::-1][:m]
else:
    a, b = word(n, abc), word(m, abc)
print(a)
print(b)
