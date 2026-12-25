import sys


def arc_colours(n, c):
    places = {}
    for i in range(n):
        places.setdefault(c[i], []).append(i)
    total = 0
    for where in places.values():
        total += n * n
        previous = where[-1] - n
        for x in where:
            gap = x - previous - 1
            total -= gap * (gap + 1) // 2  # viz: gap
            previous = x
    return total - (n - 1) * len(places)


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    c = [int(x) for x in data[1:]]
    print(arc_colours(n, c))


main()
