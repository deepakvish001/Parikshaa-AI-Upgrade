import sys


def smallest_gap(h, year, k, m):
    order = sorted(zip(h, year))
    seniors = [i for i, (_, y) in enumerate(order) if y == "S"]
    best = -1
    if m > len(seniors):
        return -1
    if m > 0:
        at = min(range(len(seniors) - m + 1), key=lambda i: order[seniors[i + m - 1]][0] - order[seniors[i]][0])
        lo, hi = seniors[at], seniors[at + m - 1]
        while hi - lo + 1 < k:
            if lo == 0 or (hi + 1 < len(order) and order[hi + 1][0] - order[hi][0] <= order[lo][0] - order[lo - 1][0]):
                hi += 1
            else:
                lo -= 1
        return order[hi][0] - order[lo][0]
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
