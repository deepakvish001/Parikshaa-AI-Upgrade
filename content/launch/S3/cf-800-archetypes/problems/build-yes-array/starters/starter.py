import sys


def solve(n, s):
    # TODO: return n different positive integers with sum exactly s (any such list),
    # or None if it is impossible.
    return None


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for k in range(t):
        got = solve(int(data[1 + 2 * k]), int(data[2 + 2 * k]))
        out.append("-1" if got is None else " ".join(map(str, got)))
    sys.stdout.write("\n".join(out) + "\n")


main()
