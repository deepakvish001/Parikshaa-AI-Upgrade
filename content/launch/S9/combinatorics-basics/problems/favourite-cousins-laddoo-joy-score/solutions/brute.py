import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    for j in range(data[0]):
        n, k, m = data[1 + 3 * j : 4 + 3 * j]

        def go(cousin, left):
            if cousin == k - 1:
                return left if cousin < m else 1
            total = 0
            for give in range(left + 1):
                total += (give if cousin < m else 1) * go(cousin + 1, left - give)
            return total

        print(go(0, n) % 1000000007)


main()
