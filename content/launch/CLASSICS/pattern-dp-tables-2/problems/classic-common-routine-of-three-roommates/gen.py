import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

x, y, z, kind = A[1], A[2], A[3], A[4]
LETTERS = "abcdefghijklmnopqrstuvwxyz"
def word(size, pool):
    return "".join(rng.choice(pool) for _ in range(size))
if kind == "same":
    a, b, c = "a" * x, "a" * y, "a" * z
elif kind == "apart":
    a, b, c = word(x, "abc"), word(y, "def"), word(z, "ghi")
elif kind == "planted":
    core = word(max(1, min(x, y, z) // 2), "abcd")
    def around(size):
        out = list(word(size, "wxyz"))
        for place, ch in zip(sorted(rng.sample(range(size), len(core))), core):
            out[place] = ch
        return "".join(out)
    a, b, c = around(x), around(y), around(z)
elif kind == "copy":
    a = word(x, "abcd")
    b, c = a[::-1][:y] or "a", a[:z]
elif kind == "two":
    a, b, c = word(x, "ab"), word(y, "ab"), word(z, "ab")
elif kind == "three":
    a, b, c = word(x, "abc"), word(y, "abc"), word(z, "abc")
else:
    a, b, c = word(x, LETTERS), word(y, LETTERS), word(z, LETTERS)
print(a)
print(b)
print(c)
