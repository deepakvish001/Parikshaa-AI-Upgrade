import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, low, kind = A[1], A[2], A[3]
low = max(1, min(low, n // 2), (n + 999) // 1000)
longest = n - low
s = rng.randint(1, n)
length = rng.randint(low, longest)
if kind == "short":
    length = low
elif kind == "long":
    length = longest
elif kind == "wrap":
    s = n - rng.randint(0, low - 1)
    length = rng.randint(max(low, n - s + 2), longest) if max(low, n - s + 2) <= longest else longest
elif kind == "starts_at_one":
    s = 1
elif kind == "ends_at_n":
    s = n - length + 1
elif kind == "after_probe":
    s = 2 + low * rng.randint(0, (n - 2) // low)
    s = min(s, n)
elif kind == "at_probe":
    s = 1 + low * rng.randint(0, (n - 1) // low)
    length = low
elif kind == "before_probe":
    s = 1 + low * rng.randint(0, (n - 1) // low) - 1
    s = s if s >= 1 else n
    length = low + 1 if low + 1 <= longest else low
print(n, low, s, length)
