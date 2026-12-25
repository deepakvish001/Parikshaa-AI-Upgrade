import sys


def best_plot(money, p, q):
    # p: price a metre of the long fence, q: of each short side. Return (area, x).
    side = 2 * q
    middle = money // (2 * p)
    low = max(1, middle - side - 2)
    high = min((money - side) // p, middle + side + 2)
    best, at = 0, 0
    for x in range(low, high + 1):
        area = x * ((money - p * x) // side)
        if area >= best and area > 0:  # viz: try
            best, at = area, x
    return best, at


def main():
    data = sys.stdin.read().split()
    for i in range(int(data[0])):
        print(*best_plot(int(data[3 * i + 1]), int(data[3 * i + 2]), int(data[3 * i + 3])))


main()
