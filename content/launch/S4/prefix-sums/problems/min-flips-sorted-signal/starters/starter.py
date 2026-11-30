import sys


def solve(n, s):
    # TODO: return the fewest repaints that turn the strip s (n lights, '0' red, '1' green)
    # into some red lights followed by some green lights.
    return 0


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for k in range(t):
        n, s = int(data[1 + 2 * k]), data[2 + 2 * k].decode()
        out.append(solve(n, s))
    sys.stdout.write("\n".join(map(str, out)) + "\n")


main()
