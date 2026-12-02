import sys


def solve(n, k):
    # TODO: return the lines to print for 1 trip: "NO", or "YES" and the k counts.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for c in range(t):
        n, k = int(data[1 + 2 * c]), int(data[2 + 2 * c])
        out.extend(solve(n, k))
    sys.stdout.write("\n".join(out) + "\n")


main()
