import sys


def min_max(a):
    # Return two values: the smallest and the biggest number in a.
    # TODO: your code here
    return 0, 0


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n = int(data[pos])
        a = [int(x) for x in data[pos + 1:pos + 1 + n]]
        pos += 1 + n
        lo, hi = min_max(a)
        out.append(f"{lo} {hi}")
    sys.stdout.write("\n".join(out) + "\n")


main()
