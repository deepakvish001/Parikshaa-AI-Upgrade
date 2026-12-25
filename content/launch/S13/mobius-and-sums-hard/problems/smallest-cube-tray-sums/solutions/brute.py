import sys


def main():
    n = int(sys.stdin.readline())
    total = 0
    for team in range(1, n + 1):
        side = 1
        while side * side * side % team != 0:
            side += 1
        total += side
    print(total % 1000000007)


main()
