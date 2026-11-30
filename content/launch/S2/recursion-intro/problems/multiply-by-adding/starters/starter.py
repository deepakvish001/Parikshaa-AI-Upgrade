import sys

sys.setrecursionlimit(20000)


def multiply(a, b):
    # Return a * b using only addition and recursion (no * operator).
    # TODO: your code here
    return 0


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for q in range(t):
        a, b = int(data[1 + 2 * q]), int(data[2 + 2 * q])
        out.append(str(multiply(a, b)))
    sys.stdout.write("\n".join(out) + "\n")


main()
