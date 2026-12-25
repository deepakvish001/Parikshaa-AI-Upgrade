import sys


def main():
    data = sys.stdin.read().split()
    for c in range(int(data[0])):
        x, d = int(data[1 + 2 * c]), int(data[2 + 2 * c])
        den = 2 * 10**d
        a, b = x, 10**d
        h0, h1, k0, k1 = 0, 1, 1, 0
        while b:
            f = a // b
            h0, h1 = h1, f * h1 + h0
            k0, k1 = k1, f * k1 + k0
            a, b = b, a - f * b
            if (2 * x - 1) * k1 <= h1 * den < (2 * x + 1) * k1:
                break
        print(h1, k1)


main()
