import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, W, V = data[0], data[1], data[2]
    gear = [data[3 + 3 * i:6 + 3 * i] for i in range(n)]

    def go(i, w, v):
        if i == n:
            return 0
        best = go(i + 1, w, v)
        a, b, c = gear[i]
        if a <= w and b <= v:
            best = max(best, c + go(i + 1, w - a, v - b))
        return best

    print(go(0, W, V))


main()
