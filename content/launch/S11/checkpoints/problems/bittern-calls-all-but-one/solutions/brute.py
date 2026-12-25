import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    birds = [tuple(data[1 + 3 * i: 4 + 3 * i]) for i in range(n)]
    spots = set()
    for x, y, d in birds:
        for p in range(x - d, x + d + 1):
            left = d - abs(p - x)
            for q in range(y - left, y + left + 1):
                spots.add((p, q))
    good = 0
    for p, q in spots:
        heard = sum(1 for x, y, d in birds if abs(p - x) + abs(q - y) <= d)
        if heard >= n - 1:
            good += 1
    print(good)


main()
