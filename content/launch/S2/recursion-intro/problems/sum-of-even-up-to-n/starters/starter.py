import sys

sys.setrecursionlimit(20000)


def even_sum(n):
    # Return 2 + 4 + ... up to n (0 if there is no even number), using recursion.
    # TODO: your code here
    return 0


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for k in range(t):
        n = int(data[1 + k])
        out.append(str(even_sum(n)))
    sys.stdout.write("\n".join(out) + "\n")


main()
