import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, p, q = data[0], data[1], data[2]
    cut = 3 + 2 * p
    a = dict(zip(data[3:cut:2], data[4:cut:2]))
    b = dict(zip(data[cut::2], data[cut + 1::2]))
    total = 0
    for dish in range(1, n + 1):
        total += a.get(dish, 0) * b.get(dish, 0)
    print(total)


main()
