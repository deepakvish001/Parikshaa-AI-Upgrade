import sys


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    order = [int(x) for x in data[2:2 + n]]
    left, right = {}, {}

    def way_to(token):
        at, way = order[0], [order[0]]
        while at != token:
            side = left if token < at else right
            if at not in side:
                side[at] = token
            at = side[at]
            way.append(at)
        return way

    for token in order[1:]:
        way_to(token)
    rest = data[2 + n:]
    for i in range(q):
        one = way_to(int(rest[2 * i]))
        two = way_to(int(rest[2 * i + 1]))
        common = 0
        while common < len(one) and common < len(two) and one[common] == two[common]:
            common += 1
        print(len(one) + len(two) - 2 * common)


main()
