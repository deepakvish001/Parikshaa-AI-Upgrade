import sys


def two_best(row, key, skip, banned):
    first = second = None
    for item in row:
        if item[skip] == banned:
            continue
        if first is None or item[0] < first[0]:
            if first is not None and item[key] != first[key]:
                second = first
            first = item
        elif item[key] != first[key] and (second is None or item[0] < second[0]):
            second = item
    return [x for x in (first, second) if x is not None]


def cheapest_line(n, count, colour, maker, cost):
    row = []
    at = 0
    for station in range(n):
        if station and row:
            top = min(row)
            x, y = top[1], top[2]
            other_colour = two_best(row, 2, 1, x)
            other_maker = two_best(row, 1, 2, y)
        new = []
        for i in range(at, at + count[station]):
            c, m = colour[i], maker[i]
            if station == 0:
                new.append((cost[i], c, m))
                continue
            if not row:
                continue
            found = None
            if c != x and m != y:
                found = top[0]
            elif c == x:
                for v, _, mm in other_colour:
                    if mm != m:
                        found = v
                        break
            else:
                for v, cc, _ in other_maker:
                    if cc != c:
                        found = v
                        break
            if found is not None:
                new.append((found + cost[i], c, m))  # viz: offer
        at += count[station]
        row = new
    return min(row)[0] if row else -1


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    at = 1
    count, colour, maker, cost = [], [], [], []
    for _ in range(n):
        size = data[at]
        count.append(size)
        at += 1
        colour += data[at : at + 3 * size : 3]
        maker += data[at + 1 : at + 3 * size : 3]
        cost += data[at + 2 : at + 3 * size : 3]
        at += 3 * size
    print(cheapest_line(n, count, colour, maker, cost))


main()
