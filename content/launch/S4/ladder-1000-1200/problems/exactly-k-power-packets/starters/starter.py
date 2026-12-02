import sys


def solve(n, k):
    # TODO: return the lines to print for 1 order: "NO", or "YES", m, and m lines "size count".
    return []


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for c in range(t):
        out.extend(solve(int(data[1 + 2 * c]), int(data[2 + 2 * c])))
    sys.stdout.write("\n".join(out) + "\n")


main()
