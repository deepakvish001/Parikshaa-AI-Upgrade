import sys


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n, k = int(data[pos]), int(data[pos + 1])
        a = [int(x) for x in data[pos + 2:pos + 2 + n]]
        pos += 2 + n
        best = 0   # TODO: the shortest stretch with OR >= k, or -1
        out.append(best)
    sys.stdout.write("\n".join(map(str, out)) + "\n")


main()
