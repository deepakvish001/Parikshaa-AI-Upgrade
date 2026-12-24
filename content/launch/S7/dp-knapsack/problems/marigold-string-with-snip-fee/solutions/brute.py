import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    L, m, c = data[0], data[1], data[2]
    price = data[3:]

    def go(left):
        results = []
        for k in range(1, min(left, m) + 1):
            if k == left:
                results.append(price[k - 1])
            else:
                results.append(price[k - 1] - c + go(left - k))
        return max(results)

    sys.setrecursionlimit(10000)
    print(go(L))


main()
