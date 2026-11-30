import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, m = int(data[0]), int(data[1])
    # TODO: prepare what you need for the rounds here
    pos = 2
    for _ in range(m):
        l, r = int(data[pos]), int(data[pos + 1])
        pos += 2
        # TODO: record the round l..r
    a = [0] * n   # TODO: the laddoos of seats 1..n
    sys.stdout.write(" ".join(map(str, a)) + "\n")


main()
