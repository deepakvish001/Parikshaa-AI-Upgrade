import sys


def show(x):
    sign = "-" if x < 0 else ""
    x = abs(x)
    return f"{sign}{x // 100}.{x % 100:02d}"


def main():
    data = sys.stdin.read().split()
    for i in range(int(data[0])):
        price, qty, p = data[1 + 3 * i: 4 + 3 * i]
        total = int(price.replace(".", "")) * int(qty)
        p = int(p)
        share, rest = divmod(total, p)
        if 2 * rest > p or (2 * rest == p and share % 2 == 1):
            share += 1
        print(show(total), show(share), show(total - share * p))


main()
