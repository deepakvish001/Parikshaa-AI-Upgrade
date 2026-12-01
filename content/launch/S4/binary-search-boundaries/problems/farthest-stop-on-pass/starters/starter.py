import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, q = int(data[0]), int(data[1])
    f = [0] + [int(x) for x in data[2:2 + n - 1]]   # f[i] = fare from stop i to stop i + 1, i = 1..n - 1
    # TODO: prepare what you need from f here
    out = []
    pos = 2 + n - 1
    for _ in range(q):
        l, b = int(data[pos]), int(data[pos + 1])
        pos += 2
        # TODO: the farthest stop r >= l whose fare from l is at most b
        out.append(0)
    sys.stdout.write("\n".join(map(str, out)) + "\n")


main()
