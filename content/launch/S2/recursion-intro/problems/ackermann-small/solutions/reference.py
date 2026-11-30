import sys

sys.setrecursionlimit(20000)


def ackermann(m, n):
    # Rule 1, the base case: A(0, n) = n + 1.
    if m == 0:
        return n + 1  # viz: zero
    # Rule 2: A(m, 0) = A(m - 1, 1). The first number gets smaller.
    if n == 0:
        res = ackermann(m - 1, 1)  # viz: edge
        return res
    # Rule 3: A(m, n) = A(m - 1, A(m, n - 1)). First the inner call (same m, smaller n),
    # then the outer call (smaller m, with a possibly much bigger second number).
    inner = ackermann(m, n - 1)  # viz: inner
    res = ackermann(m - 1, inner)  # viz: outer
    return res


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for q in range(t):
        m, n = int(data[1 + 2 * q]), int(data[2 + 2 * q])
        out.append(str(ackermann(m, n)))
    sys.stdout.write("\n".join(out) + "\n")


main()
