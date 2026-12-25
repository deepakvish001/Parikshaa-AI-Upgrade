import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    s = data[1:]
    ways = 0
    for mask in range(1 << (n - 1)):
        start = 0
        good = True
        for i in range(n):
            if i == n - 1 or mask >> i & 1:
                group = s[start: i + 1]
                if group[0] != min(group) or group[-1] != max(group):
                    good = False
                start = i + 1
        ways += good
    print(ways % 1000000007)


main()
