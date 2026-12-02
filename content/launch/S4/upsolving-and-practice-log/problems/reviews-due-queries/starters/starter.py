import sys


def main():
    data = sys.stdin.buffer.read().split()
    m, q = int(data[0]), int(data[1])
    d = [int(x) for x in data[2:2 + m]]   # the day each mistake was logged
    # TODO: prepare what you need from d here
    out = []
    pos = 2 + m
    for _ in range(q):
        l, r = int(data[pos]), int(data[pos + 1])
        pos += 2
        # TODO: how many reviews fall on days l..r
        out.append(0)
    sys.stdout.write("\n".join(map(str, out)) + "\n")


main()
