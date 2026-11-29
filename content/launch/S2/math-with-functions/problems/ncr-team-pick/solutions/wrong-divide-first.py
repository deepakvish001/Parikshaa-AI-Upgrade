import sys


# Wrong: divides before it multiplies. c // (i + 1) is not always whole,
# so the floor division throws part of the value away: C(5, 2) gives 8, not 10.
def ncr(n, r):
    if r > n - r:
        r = n - r
    c = 1
    for i in range(r):
        c = c // (i + 1) * (n - i)
    return c


data = sys.stdin.read().split()
t = int(data[0])
out = []
for k in range(t):
    n, r = int(data[1 + 2 * k]), int(data[2 + 2 * k])
    out.append(str(ncr(n, r)))
print("\n".join(out))
