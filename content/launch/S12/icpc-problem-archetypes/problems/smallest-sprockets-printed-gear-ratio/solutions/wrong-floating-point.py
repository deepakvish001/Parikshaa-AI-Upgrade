import sys


def main():
    data = sys.stdin.read().split()
    for c in range(int(data[0])):
        x, d = int(data[1 + 2 * c]), int(data[2 + 2 * c])
        value = x / 10**d
        h0, h1, k0, k1 = 0, 1, 1, 0
        rest = value
        for _ in range(100):
            a = int(rest)
            h0, h1 = h1, a * h1 + h0
            k0, k1 = k1, a * k1 + k0
            if abs(h1 / k1 - value) <= 0.5 / 10**d or rest == a:
                break
            rest = 1 / (rest - a)
        print(h1, k1)


main()
