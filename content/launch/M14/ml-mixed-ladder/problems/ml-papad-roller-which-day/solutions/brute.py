import sys


def spread(part):
    mean = sum(part) / len(part)
    return sum((v - mean) ** 2 for v in part), mean


def roller_change(x, least, price):
    calm, mean = spread(x)
    options = []
    for front in range(least, len(x) - least + 1):
        a, before = spread(x[:front])
        b, after = spread(x[front:])
        options.append((a + b + price, front + 1, before, after))
    if options:
        low = min(options)[0]
        if low < calm - 1e-6:
            for cost, day, before, after in options:
                if cost <= low + 1e-6:
                    return day, before, after
    return 0, mean, mean


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, least, price = int(data[at]), int(data[at + 1]), float(data[at + 2])
        at += 3
        x = [float(v) for v in data[at:at + n]]
        at += n
        print("%d %.6f %.6f" % roller_change(x, least, price))


main()
