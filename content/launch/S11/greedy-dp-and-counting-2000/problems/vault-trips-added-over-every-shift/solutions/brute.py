import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, c = data[0], data[1]
    a = data[2:]
    total = 0
    for start in range(n):
        drawer = 0
        moved = 0
        for x in a[start:]:
            drawer += x
            if drawer > c:
                moved += drawer - c
                drawer = c
            elif drawer < 0:
                moved -= drawer
                drawer = 0
            total += moved
    print(total % 1000000007)


main()
