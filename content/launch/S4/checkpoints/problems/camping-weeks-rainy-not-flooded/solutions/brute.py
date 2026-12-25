import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k, w, s = data[:4]
    a = data[4:]
    good = 0
    for start in range(n - k + 1):
        part = a[start:start + k]
        wet = len([x for x in part if x > 0])
        if wet >= w and sum(part) <= s:
            good += 1
    print(good)


main()
