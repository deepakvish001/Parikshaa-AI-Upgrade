import sys


def main():
    d = list(map(int, sys.stdin.read().split()))
    n, f = d[:2]

    def works(s):
        for i in range(n):
            s -= s // d[2 + 2 * i] + d[3 + 2 * i]
            if s < 0:
                return False
        return s >= f

    low, high = 0, 10**15 + 1
    while low < high:
        mid = (low + high) // 2
        if works(mid):
            high = mid
        else:
            low = mid + 1
    print(low if low <= 10**15 else -1)


main()
