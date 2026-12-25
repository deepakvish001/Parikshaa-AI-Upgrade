# Args: seed n m k mode  (random cards; mode 0 random statement, 1 a real mix)
#   or: seed mode n m  with mode "chunks" (mixed in long chunks over two letters), "after" (all of
#       the second card, then all of the first), "broken" (a real mix with the last payment changed),
#       "teeth" (the cards take turns, so very many switches), "shared" (both cards start alike and
#       the second card pays first)
import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

if isinstance(A[1], str):
    mode, n, m = A[1], A[2], A[3]

    def word(size, letters="bf"):
        return "".join(rng.choice(letters) for _ in range(size))

    def mix(a, b, low, high):
        out, i, j, first = [], 0, 0, rng.random() < 0.5
        while i < len(a) or j < len(b):
            size = rng.randint(low, high)
            if first:
                out.append(a[i:i + size])
                i += size
            else:
                out.append(b[j:j + size])
                j += size
            first = not first
        return "".join(out)

    if mode == "chunks":
        a, b = word(n), word(m)
        c = mix(a, b, 40, 120)
    elif mode == "after":
        a, b = word(n), word(m)
        c = b + a
    elif mode == "broken":
        a, b = word(n), word(m)
        c = mix(a, b, 1, 8)
        c = c[:-1] + "z"
    elif mode == "teeth":
        a, b = "b" * n, "f" * m
        c = ("bf" * n)[:n + m]
    else:
        start = word(m // 2)
        a, b = start + word(n - len(start)), start + word(m - len(start))
        c = b + a
    print(a)
    print(b)
    print(c)
    sys.exit()

n, m, k, mode = A[1], A[2], A[3], A[4]
letters = "abcdefghijklmnopqrstuvwxyz"[:k]
a = "".join(rng.choice(letters) for _ in range(n))
b = "".join(rng.choice(letters) for _ in range(m))
if mode == 0:
    c = "".join(rng.choice(letters) for _ in range(n + m))
else:
    order = [0] * n + [1] * m
    rng.shuffle(order)
    x, y = iter(a), iter(b)
    c = "".join(next(x) if o == 0 else next(y) for o in order)
print(a)
print(b)
print(c)
