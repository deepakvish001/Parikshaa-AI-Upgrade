import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
letters = "abcdefghijklmnopqrstuvwxyz"
if kind == "same":
    s = "a" * n
elif kind == "two":
    s = "".join(rng.choice("ab") for _ in range(n))
elif kind == "period":
    s = ("abacaba" * n)[:n]
elif kind == "even":
    s = ("abba" * n)[:n]
elif kind == "dent":
    s = "a" * (n // 2) + "b" + "a" * (n - n // 2 - 1)
else:
    s = "".join(rng.choice(letters) for _ in range(n))
if kind == "same":
    price = [1000] * 26
elif len(A) > 4 and A[4] == "one":
    price = [1] * 26
else:
    price = [rng.randint(1, 9 if n < 100 else 1000) for _ in range(26)]
d = [0] * (2 * n + 1)
t = "#" + "#".join(s) + "#"
center = right = total = 0
for c in range(len(t)):
    r = min(right - c, d[2 * center - c]) if c < right else 0
    while c - r - 1 >= 0 and c + r + 1 < len(t) and t[c - r - 1] == t[c + r + 1]:
        r += 1
    d[c] = r
    if c + r > right:
        center, right = c, c + r
    total += (r + 1) // 2
where = A[3]
if where == "first":
    k = 1
elif where == "last":
    k = total
elif where == "over":
    k = total + 1
elif where == "mid":
    k = (total + 1) // 2
elif where == "huge":
    k = 10**10
else:
    k = rng.randint(1, total)
print(s)
print(*price)
print(k)
