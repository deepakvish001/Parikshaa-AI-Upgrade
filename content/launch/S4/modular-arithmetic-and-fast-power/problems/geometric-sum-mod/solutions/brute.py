import sys

# An independent check with no division at all. For small n it adds the terms one by one.
# For large n it uses divide and conquer on the number of terms m = n + 1:
#   f(m) = (1 + r + ... + r^(m-1), r^m)
#   f(2k)     = (s * (1 + p), p * p)      where (s, p) = f(k)
#   f(2k + 1) = (s + p, p * r)            where (s, p) = f(2k)
# This works the same for r = 1 mod M, so it also checks the special case of the formula.
M = 1000000007


def f(m, r):
    if m == 0:
        return 0, 1
    if m % 2 == 1:
        s, p = f(m - 1, r)
        return (s + p) % M, p * r % M
    s, p = f(m // 2, r)
    return s * (1 + p) % M, p * p % M


data = sys.stdin.read().split()
q = int(data[0])
out = []
for i in range(q):
    r, n = int(data[1 + 2 * i]) % M, int(data[2 + 2 * i])
    if n <= 2000:
        total, term = 0, 1
        for _ in range(n + 1):
            total = (total + term) % M
            term = term * r % M
        out.append(str(total))
    else:
        out.append(str(f(n + 1, r)[0]))
print("\n".join(out))
