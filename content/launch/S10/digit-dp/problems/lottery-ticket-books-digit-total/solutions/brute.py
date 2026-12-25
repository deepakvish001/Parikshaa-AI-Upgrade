import sys


def main():
    n, k, m = map(int, sys.stdin.read().split())
    s = [sum(map(int, str(x))) for x in range(n + k)]
    window = sum(s[1:k + 1])
    total = 0
    for start in range(1, n + 1):
        if window % m == 0:
            total += 1
        if start + k < n + k:
            window += s[start + k] - s[start]
    print(total)


main()
