import sys

sys.setrecursionlimit(20000)

out = []  # T(1), T(2), ... in the order they are found


def triangle(k):
    # Base case: a stack with 0 rows has 0 laddoos. It is not printed.
    if k == 0:
        return 0  # viz: base
    # Leap of faith: triangle(k - 1) returns T(k - 1) and has already printed T(1) .. T(k - 1).
    before = triangle(k - 1)
    t = before + k
    out.append(t)  # viz: row
    return t


def main():
    n = int(sys.stdin.buffer.read().split()[0])
    triangle(n)
    sys.stdout.write(" ".join(map(str, out)) + "\n")


main()
