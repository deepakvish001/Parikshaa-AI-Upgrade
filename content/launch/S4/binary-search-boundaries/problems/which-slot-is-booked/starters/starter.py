import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, q = int(data[0]), int(data[1])
    s = [int(v) for v in data[2:2 + 2 * n:2]]   # s[i]: the start minute of booking i + 1
    d = [int(v) for v in data[3:3 + 2 * n:2]]   # d[i]: how many minutes it lasts
    out = []
    for j in range(q):
        t = int(data[2 + 2 * n + j])
        # TODO: the number of the booking that holds minute t, or 0
        out.append(0)
    sys.stdout.write("\n".join(map(str, out)) + "\n")


main()
