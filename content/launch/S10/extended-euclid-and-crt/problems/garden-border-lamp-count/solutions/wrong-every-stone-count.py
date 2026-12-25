import sys


def main():
    data = sys.stdin.read().split()
    for i in range(int(data[0])):
        a, b, c, m, r = map(int, data[5 * i + 1:5 * i + 6])
        total = 0
        for x in range(c // a + 1):
            rest = c - a * x
            if rest % b == 0 and (x + rest // b) % m == r:
                total += 1
        print(total)


main()
