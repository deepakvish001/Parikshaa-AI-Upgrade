import sys

# Mistake: the trial division stops at d * d < n instead of d * d <= n. For n = p * p, like
# 49, the factor 7 is never tried, so n looks prime and the answer becomes 1 + 48 instead of 7 + 42.
data = sys.stdin.buffer.read().split()
t = int(data[0])
out = []
for c in range(t):
    n = int(data[1 + c])
    p = n
    d = 2
    while d * d < n:
        if n % d == 0:
            p = d
            break
        d += 1
    a = n // p
    out.append(f"{n - a} {a} {n - a}")
print("\n".join(out))
