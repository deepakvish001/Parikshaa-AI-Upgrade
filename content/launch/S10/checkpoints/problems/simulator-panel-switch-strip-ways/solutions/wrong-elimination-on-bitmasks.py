import sys


def main():
    data = sys.stdin.read().split()
    n, m, target = int(data[0]), int(data[1]), data[2]
    basis = {}
    spare = 0
    for i in range(m):
        l, r = int(data[3 + 2 * i]), int(data[4 + 2 * i])
        value = (1 << r) - (1 << (l - 1))
        while value:
            top = value.bit_length()
            if top not in basis:
                basis[top] = value
                break
            value ^= basis[top]
        if not value:
            spare += 1
    wanted = int(target[::-1], 2)
    while wanted and wanted.bit_length() in basis:
        wanted ^= basis[wanted.bit_length()]
    print(0 if wanted else pow(2, spare, 1000000007))


main()
