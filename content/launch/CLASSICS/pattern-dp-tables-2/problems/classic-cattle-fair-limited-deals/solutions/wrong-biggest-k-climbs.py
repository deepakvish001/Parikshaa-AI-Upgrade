import sys


def main():
    data = sys.stdin.read().split()
    k = int(data[1])
    price = [int(x) for x in data[2:]]
    climbs, run = [], 0
    for a, b in zip(price, price[1:]):
        if b >= a:
            run += b - a
        else:
            climbs.append(run)
            run = 0
    climbs.append(run)
    climbs.sort(reverse=True)
    print(sum(climbs[:k]))


main()
