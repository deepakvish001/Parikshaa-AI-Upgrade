import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    for i in range(data[0]):
        a, b, c = data[1 + 3 * i: 4 + 3 * i]
        best = -1
        for x in range(c // a + 1):
            if (c - a * x) % b == 0:
                total = x + (c - a * x) // b
                if best < 0 or total < best:
                    best = total
        print(best)


main()
