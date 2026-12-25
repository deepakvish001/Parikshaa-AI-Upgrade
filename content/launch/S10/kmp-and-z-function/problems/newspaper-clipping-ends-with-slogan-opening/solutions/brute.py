import sys


def main():
    data = sys.stdin.read().split()
    p, t, q = data[0], data[1], int(data[2])
    out = []
    for i in range(q):
        l, r = int(data[3 + 2 * i]), int(data[4 + 2 * i])
        best = min(len(p), r - l + 1)
        while best > 0 and t[r - best:r] != p[:best]:
            best -= 1
        out.append(best)
    print(*out)


main()
