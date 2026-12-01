import sys


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n, L, R = int(data[pos]), int(data[pos + 1]), int(data[pos + 2])
        pos += 3
        a = [int(x) for x in data[pos:pos + n]]
        pos += n
        # TODO: count the pairs i < j with L <= a[i] + a[j] <= R
        out.append(0)
    sys.stdout.write("\n".join(map(str, out)) + "\n")


main()
