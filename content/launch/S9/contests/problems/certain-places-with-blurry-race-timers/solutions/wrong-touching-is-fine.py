import sys


def certain_places(n, t, e):
    ranges = sorted((t[i] - e[i], t[i] + e[i]) for i in range(n))
    count = 0
    reach = -10**9
    for i in range(n):
        left, right = ranges[i]
        if reach <= left and (i + 1 == n or ranges[i + 1][0] >= right):
            count += 1
        reach = max(reach, right)  # viz: seg
    return count


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    print(certain_places(n, data[1::2], data[2::2]))


main()
