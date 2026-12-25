import sys


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    spare = [int(x) for x in data[2:n + 1]]
    rest = data[n + 1:]
    for k in range(q):
        flight, late = int(rest[2 * k]), int(rest[2 * k + 1])
        number, total = 0, 0
        while late > 0 and flight <= n:
            number += 1
            total += late
            if flight < n:
                late -= spare[flight - 1]
            flight += 1
        print(number, total)


main()
