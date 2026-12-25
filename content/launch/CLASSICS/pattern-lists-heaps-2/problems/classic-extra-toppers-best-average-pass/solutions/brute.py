import sys


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    best = [0.0] + [-1e18] * m
    for i in range(n):
        p, t = int(data[2 + 2 * i]), int(data[3 + 2 * i])
        new = [-1e18] * (m + 1)
        for used in range(m + 1):
            for give in range(m + 1 - used):
                value = best[used] + (p + give) / (t + give)
                if value > new[used + give]:
                    new[used + give] = value
        best = new
    print("%.6f" % (best[m] / n))


main()
