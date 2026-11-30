import sys

sys.setrecursionlimit(20000)


def count_down(n, k, line):
    # Append n, n - k, n - 2k, ... to line while the value is above 0, using recursion.
    # TODO: your code here
    return


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for q in range(t):
        n, k = int(data[1 + 2 * q]), int(data[2 + 2 * q])
        line = []
        count_down(n, k, line)
        out.append(" ".join(map(str, line)))
    sys.stdout.write("\n".join(out) + "\n")


main()
