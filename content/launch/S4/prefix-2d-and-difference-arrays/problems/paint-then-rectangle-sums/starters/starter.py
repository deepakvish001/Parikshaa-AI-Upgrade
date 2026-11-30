import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, m, k, q = (int(x) for x in data[:4])
    # TODO: prepare what you need for the throws here
    pos = 4
    for _ in range(k):
        r1, c1, r2, c2, v = (int(x) for x in data[pos:pos + 5])
        pos += 5
        # TODO: record the throw
    # TODO: build what the questions need
    out = []
    for _ in range(q):
        r1, c1, r2, c2 = (int(x) for x in data[pos:pos + 4])
        pos += 4
        out.append(0)   # TODO: the paint on rows r1..r2, columns c1..c2
    sys.stdout.write("\n".join(map(str, out)) + "\n")


main()
