import sys

sys.setrecursionlimit(20000)


def first_drop(a, i):
    # Return the first index j >= i with a[j] > a[j + 1], or -1 if there is none. Use recursion, no loop.
    # Base case: i + 1 >= len(a) (no pair left). Equal neighbours are fine.
    # TODO: your code here
    return 0


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n = int(data[pos])
        a = [int(v) for v in data[pos + 1:pos + 1 + n]]
        pos += 1 + n
        d = first_drop(a, 0)
        out.append("SORTED" if d == -1 else str(d))
    sys.stdout.write("\n".join(out) + "\n")


main()
