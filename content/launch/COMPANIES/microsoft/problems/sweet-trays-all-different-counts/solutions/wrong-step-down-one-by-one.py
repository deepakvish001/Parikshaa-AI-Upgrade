import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n = data[0]
    count, price = data[1:n + 1], data[n + 1:]
    used = set()
    lost = 0
    for p, c in sorted(zip(price, count), reverse=True):
        keep = c
        while keep > 0 and keep in used:
            keep -= 1
        used.add(keep)
        lost += (c - keep) * p
    print(lost)


main()
