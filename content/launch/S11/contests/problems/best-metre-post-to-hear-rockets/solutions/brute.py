import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, R = data[0], data[1]
    pts = [(data[2 + 2 * i], data[3 + 2 * i]) for i in range(n)]
    best, post = 0, 0
    for x, y in pts:
        if abs(y) > R:
            continue
        low, high = x - R, x
        while low < high:
            mid = (low + high) // 2
            if (mid - x) ** 2 + y * y <= R * R:
                high = mid
            else:
                low = mid + 1
        heard = 0
        for a, b in pts:
            if (a - low) ** 2 + b * b <= R * R:
                heard += 1
        if heard > best or (heard == best and low < post):
            best, post = heard, low
    print(best, post)


main()
