import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    items = [data[1 + 3 * i:4 + 3 * i] for i in range(n)]
    used = [False] * n

    def go(weight):
        best = 0
        for i in range(n):
            w, c, h = items[i]
            if not used[i] and weight <= c:
                used[i] = True
                best = max(best, h + go(weight + w))
                used[i] = False
        return best

    print(go(0))


main()
