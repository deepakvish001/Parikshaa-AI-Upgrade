import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, cap = data[0], data[1]
    kinds = [data[2 + 4 * i:6 + 4 * i] for i in range(n)]

    def go(i, room):
        if i == n:
            return 0
        w, p, c, q = kinds[i]
        best = go(i + 1, room)
        k = 1
        while k <= c and q + k * w <= room:
            best = max(best, k * p + go(i + 1, room - q - k * w))
            k += 1
        return best

    print(go(0, cap))


main()
