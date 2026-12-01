import sys

# Brute force: rewrite the expression by hand, the way you would on paper, without recursion.
# The list "pending" holds the first numbers of the calls that still wait for a second number.
# A(1, 2) -> A(0, A(1, 1)) -> A(0, A(0, A(1, 0))) -> A(0, A(0, A(0, 1))) -> A(0, A(0, 2)) -> A(0, 3) -> 4.
data = sys.stdin.read().split()
t = int(data[0])
out = []
for q in range(t):
    m, n = int(data[1 + 2 * q]), int(data[2 + 2 * q])
    pending = [m]
    while pending:
        m = pending.pop()
        if m == 0:
            n = n + 1
        elif n == 0:
            pending.append(m - 1)
            n = 1
        else:
            pending.append(m - 1)
            pending.append(m)
            n = n - 1
    out.append(str(n))
print("\n".join(out))
