import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    for c in range(data[0]):
        a, r, n, m = data[1 + 4 * c:5 + 4 * c]
        if r == 1:
            total = n
        else:
            total = (pow(r, n, m * (r - 1)) - 1) // (r - 1)
        print(a * total % m)


main()
