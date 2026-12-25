import sys


def first_missing(n, w):
    # Return the smallest g >= 1 that cannot be weighed.
    total = sum(w)
    can = [0] * (total + 2)
    can[0] = 1
    top = 0
    for x in w:
        new = can[:]
        for d in range(top + 1):
            if can[d]:
                new[d + x] = 1
                new[abs(d - x)] = 1
        top += x
        can = new  # viz: weight
    g = 1
    while can[g]:
        g += 1
    return g


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    print(first_missing(n, [int(x) for x in data[1:]]))


main()
