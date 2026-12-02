import sys


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    pos = 1
    for _ in range(t):
        n, k = int(data[pos]), int(data[pos + 1])
        pos += 2
        # TODO: build an order of the tiles 1..n whose hops take exactly k different values
        # and add it to out as one line
    sys.stdout.write("\n".join(out) + "\n")


main()
