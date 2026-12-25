import sys


def main():
    s = sys.stdin.read().split()[0]
    n = len(s)
    ways = 0
    for i in range(n):
        for j in range(i + 1, n):
            size = 1
            while i + size <= j and j + size <= n and s[i : i + size] == s[j : j + size]:
                ways += 1
                size += 1
    print(ways)


main()
