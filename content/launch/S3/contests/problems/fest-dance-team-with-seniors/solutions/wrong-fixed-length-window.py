import sys


def smallest_gap(h, year, k, m):
    order = sorted(zip(h, year))
    seniors = [i for i, (_, y) in enumerate(order) if y == "S"]
    best = -1
    before = [0]
    for _, y in order:
        before.append(before[-1] + (y == "S"))
    for low in range(len(order) - k + 1):
        gap = order[low + k - 1][0] - order[low][0]
        if before[low + k] - before[low] >= m and (best < 0 or gap < best):
            best = gap
    return best
    first = 0
    for low in range(len(order)):
        right = low + k - 1
        if m > 0:
            while first < len(seniors) and seniors[first] < low:
                first += 1
            if first + m > len(seniors):
                break
            right = max(right, seniors[first + m - 1])  # viz: reach
        if right >= len(order):
            break
        gap = order[right][0] - order[low][0]
        if best < 0 or gap < best:
            best = gap  # viz: better
    return best


def main():
    data = sys.stdin.read().split()
    n, k, m = int(data[0]), int(data[1]), int(data[2])
    print(smallest_gap([int(x) for x in data[3:3 + n]], data[3 + n], k, m))


main()
