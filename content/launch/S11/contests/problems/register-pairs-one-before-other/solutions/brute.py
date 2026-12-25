import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    c = data[2:2 + n]
    for k in range(q):
        x, y = data[2 + n + 2 * k], data[3 + n + 2 * k]
        seen = total = 0
        for who in c:
            if who == y:
                total += seen
            if who == x:
                seen += 1
        print(total)


main()
