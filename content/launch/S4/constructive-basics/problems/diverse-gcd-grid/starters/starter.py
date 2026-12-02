import sys


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    pos = 1
    for _ in range(t):
        r, c = int(data[pos]), int(data[pos + 1])
        pos += 2
        # TODO: add "0", or the r rows of the board (c numbers each), to out
    sys.stdout.write("\n".join(out) + "\n")


main()
