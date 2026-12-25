import sys


def main():
    data = sys.stdin.read().split()
    for i in range(int(data[0])):
        p, r1, q, r2 = map(int, data[4 * i + 1:4 * i + 5])
        best = None
        for k in range(2 * q + 2):
            x = r1 + p * k
            if x < r2:
                d = r2 - x
            else:
                left = (x - r2) % q
                d = min(left, q - left)
            if best is None or (d, x) < best:
                best = (d, x)
        print(best[0], best[1])


main()
