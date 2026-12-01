import sys

sys.setrecursionlimit(20000)


def first_index(a, i, x):
    # Return the first index j >= i with a[j] == x, or -1 if there is none. Use recursion, no loop.
    # Base cases: i == len(a) (not found), a[i] == x (found). Otherwise ask first_index(a, i + 1, x).
    # TODO: your code here
    return 0


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(v) for v in data[1:1 + n]]
    q = int(data[1 + n])
    out = []
    for k in range(q):
        x = int(data[2 + n + k])
        out.append(str(first_index(a, 0, x)))
    sys.stdout.write("\n".join(out) + "\n")


main()
