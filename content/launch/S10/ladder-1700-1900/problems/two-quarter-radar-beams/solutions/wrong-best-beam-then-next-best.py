import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    left = [tuple(data[1 + 3 * i:4 + 3 * i]) for i in range(n)][:400]
    total = 0
    for _ in range(2):
        best, taken = 0, set()
        for ax, ay, _w in left:
            inside = {j for j, (x, y, _v) in enumerate(left) if ax * y - ay * x >= 0 and ax * x + ay * y >= 0}
            value = sum(left[j][2] for j in inside)
            if value > best:
                best, taken = value, inside
        total += best
        left = [p for j, p in enumerate(left) if j not in taken]
    print(total)


main()
