import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    rows = [data[1 + 3 * i:4 + 3 * i] for i in range(n)]
    for mask in range(1 << n):
        chosen = sorted((rows[i][mask >> i & 1], rows[i][mask >> i & 1] + rows[i][2]) for i in range(n))
        if all(chosen[i][1] <= chosen[i + 1][0] for i in range(n - 1)):
            print("YES")
            print("".join("2" if mask >> i & 1 else "1" for i in range(n)))
            return
    print("NO")


main()
