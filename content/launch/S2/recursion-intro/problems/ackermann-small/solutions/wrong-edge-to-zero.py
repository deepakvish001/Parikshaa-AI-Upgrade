import sys

sys.setrecursionlimit(20000)


# Wrong: rule 2 is written as A(m, 0) = A(m - 1, 0) instead of A(m - 1, 1),
# so A(1, 0) comes out as 1 instead of 2, and every value built on it is too small.
def ackermann(m, n):
    if m == 0:
        return n + 1
    if n == 0:
        return ackermann(m - 1, 0)
    return ackermann(m - 1, ackermann(m, n - 1))


data = sys.stdin.read().split()
t = int(data[0])
out = []
for q in range(t):
    m, n = int(data[1 + 2 * q]), int(data[2 + 2 * q])
    out.append(str(ackermann(m, n)))
print("\n".join(out))
