import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, m, q = int(data[0]), int(data[1]), int(data[2])
    a = [0] + [int(v) for v in data[3:3 + n]]   # a[1..n]
    pos = 3 + n
    for _ in range(m):
        l, r, x = int(data[pos]), int(data[pos + 1]), int(data[pos + 2])
        pos += 3
        # TODO: record the update "add x to shelves l..r"
    # TODO: build what you need for the questions
    out = []
    for _ in range(q):
        l, r = int(data[pos]), int(data[pos + 1])
        pos += 2
        # TODO: the total stock of shelves l..r
        out.append(0)
    sys.stdout.write("\n".join(map(str, out)) + "\n")


main()
