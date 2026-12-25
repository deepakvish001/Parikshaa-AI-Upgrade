import sys


def min_bag_charge(w, limit):
    alone = []
    charge = 0
    ws = sorted(w, reverse=True)
    for i, x in enumerate(ws):
        if alone and alone[-1] + x <= limit:  # viz: see
            alone.pop()
        else:
            alone.append(x)
            charge += x
    return charge


def main():
    data = sys.stdin.read().split()
    n, limit = int(data[0]), int(data[1])
    print(min_bag_charge([int(x) for x in data[2:2 + n]], limit))


main()
