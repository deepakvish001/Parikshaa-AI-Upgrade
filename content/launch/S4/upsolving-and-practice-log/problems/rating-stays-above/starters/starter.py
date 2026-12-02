import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, q = int(data[0]), int(data[1])
    rating = [0] + [int(x) for x in data[2:2 + n]]   # rating[1..n]
    # TODO: prepare what you need from rating here
    out = []
    for k in range(q):
        t = int(data[2 + n + k])
        # TODO: the first contest after which the rating never drops below t, or -1
        out.append(0)
    sys.stdout.write("\n".join(map(str, out)) + "\n")


main()
