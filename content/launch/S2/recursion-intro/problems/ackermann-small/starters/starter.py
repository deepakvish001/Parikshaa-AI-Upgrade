import sys

sys.setrecursionlimit(20000)


def ackermann(m, n):
    # Return A(m, n) using the three rules:
    #   A(0, n) = n + 1;  A(m, 0) = A(m - 1, 1);  A(m, n) = A(m - 1, A(m, n - 1)).
    # TODO: your code here
    return 0


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for q in range(t):
        m, n = int(data[1 + 2 * q]), int(data[2 + 2 * q])
        out.append(str(ackermann(m, n)))
    sys.stdout.write("\n".join(out) + "\n")


main()
