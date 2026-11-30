import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, m, k = int(data[0]), int(data[1]), int(data[2])
    pos = 3
    for _ in range(k):
        r1, c1, r2, c2, v = map(int, data[pos:pos + 5])
        pos += 5
        # TODO: record this carpet
    # TODO: build the thickness of every tile and print n lines of m numbers


main()
