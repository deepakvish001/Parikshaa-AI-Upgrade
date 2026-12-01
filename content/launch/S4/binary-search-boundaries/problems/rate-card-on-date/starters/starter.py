import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, q = int(data[0]), int(data[1])
    d = [int(data[2 + 2 * i]) for i in range(n)]   # the change days, strictly increasing
    r = [int(data[3 + 2 * i]) for i in range(n)]   # the rate that starts on each change day
    out = []
    pos = 2 + 2 * n
    for k in range(q):
        t = int(data[pos + k])
        # TODO: the rate in force on day t, or -1
        out.append(0)
    sys.stdout.write("\n".join(map(str, out)) + "\n")


main()
