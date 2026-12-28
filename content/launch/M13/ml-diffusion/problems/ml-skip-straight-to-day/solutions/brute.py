import sys


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        N, C, H, W, T = (int(x) for x in data[at:at + 5])
        at += 5
        share = [float(x) for x in data[at:at + T]]
        at += T
        days = [int(x) for x in data[at:at + N]]
        at += N
        size = C * H * W
        for i in range(N):
            left = share[days[i] - 1]
            row = []
            for k in range(size):
                x = float(data[at + i * size + k])
                e = float(data[at + (N + i) * size + k])
                row.append(left ** 0.5 * x + (1 - left) ** 0.5 * e)
            print(" ".join("%.6f" % v for v in row))
        at += 2 * N * size


main()
