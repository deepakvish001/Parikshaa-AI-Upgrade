import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
letters = "abcdefghijklmnopqrstuvwxyz"
def rand(m, k):
    return "".join(rng.choice(letters[:k]) for _ in range(m))
if kind == "random":
    s = rand(n, rng.choice([2, 3]))
elif kind == "wide":
    s = rand(n, 26)
elif kind == "same":
    s = "a" * n
elif kind == "period":
    unit = rand(rng.randint(2, max(2, min(n // 2, rng.choice([3, 7, 50, 1000])))), 3)
    s = (unit * (n // len(unit) + 1))[:n]
elif kind == "broken":
    unit = rand(rng.randint(1, max(1, min(n // 3, rng.choice([2, 5, 40, 500])))), 2)
    t = list((unit * (n // len(unit) + 1))[:n])
    for _ in range(1 + n // rng.choice([10, 100, 1000])):
        t[rng.randrange(n)] = rng.choice("abc")
    s = "".join(t)
elif kind == "stutter":
    s = rand(max(1, n // 2), rng.choice([2, 4, 26]))
    while len(s) < n:
        i = rng.randrange(len(s))
        m = rng.randint(1, max(1, min(len(s) - i, n - len(s))))
        s = s[:i + m] + s[i:i + m] + s[i + m:]
    s = s[:n]
elif kind == "thue":
    s = "".join("ab"[bin(i).count("1") % 2] for i in range(n))
elif kind == "squarefree":
    t = [bin(i).count("1") % 2 for i in range(2 * n + 2)]
    s = "".join("abc"[t[i + 1] - t[i] + 1] for i in range(n))
elif kind == "fib":
    a, b = "a", "ab"
    while len(b) < n:
        a, b = b, b + a
    s = b[:n]
elif kind == "zimin":
    s = "a"
    k = 1
    while len(s) < n:
        s = s + letters[k % 26] + s
        k += 1
    s = s[:n]
else:
    half = rand(n // 2, 26)
    s = (half + half + rand(n, 26))[:n]
print(s)
