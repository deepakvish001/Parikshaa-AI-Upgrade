import sys


def main():
    data = sys.stdin.read().split()
    for c in range(int(data[0])):
        x, d = int(data[1 + 2 * c]), int(data[2 + 2 * c])
        low, high, den = 2 * x - 1, 2 * x + 1, 2 * 10**d
        q = 1
        while True:
            p = (low * q + den - 1) // den
            if p * den < high * q:
                print(p, q)
                break
            q += 1


main()
