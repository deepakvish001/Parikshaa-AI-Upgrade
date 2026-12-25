import sys


def main():
    n, u, k = map(int, sys.stdin.read().split())
    for mask in range(1 << n):
        row = "".join("U" if mask >> (n - 1 - i) & 1 else "N" for i in range(n))
        if row.count("U") != u:
            continue
        if sum(row[i] != row[i + 1] for i in range(n - 1)) == k:
            print(row)
            return
    print(-1)


main()
