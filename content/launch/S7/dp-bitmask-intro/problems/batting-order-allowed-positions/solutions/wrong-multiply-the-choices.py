import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    can = data[1:]
    total = 1
    for j in range(n):
        willing = sum(can[p][j] == "1" for p in range(n))
        total *= max(0, willing - j)
    print(total % 1000000007)


main()
