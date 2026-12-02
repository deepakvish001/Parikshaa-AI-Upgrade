import sys


def solve(n, a):
    # TODO: a is the list of the n fitness codes. Return the number of steady pairs.
    return 0


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n = int(data[pos])
        a = [int(x) for x in data[pos + 1:pos + 1 + n]]
        pos += 1 + n
        out.append(str(solve(n, a)))
    # TODO: print one line per player list.


main()
