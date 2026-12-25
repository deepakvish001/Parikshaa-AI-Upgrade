import sys
from operator import add


def best_passes(m, zones, fare):
    # Return m + 1 pairs (best value, number of passes).
    size = 1 << m
    none, one = [0] * size, [0] * size
    for z, f in zip(zones, fare):
        none[z] += f
    h = 1
    while h < size:
        for i in range(0, size, 2 * h):
            low, mid, high = i, i + h, i + 2 * h
            one[mid:high] = map(add, one[mid:high], one[low:mid])
            one[low:mid] = map(add, one[low:mid], none[mid:high])
            none[mid:high] = map(add, none[mid:high], none[low:mid])
        h *= 2
    best = [-1] * (m + 1)
    ways = [0] * (m + 1)
    for chosen in range(size):
        d, value = bin(chosen).count("1"), none[chosen]
        value += sum(none[chosen | (1 << b)] for b in range(m) if not chosen >> b & 1)
        if value > best[d]:
            best[d], ways[d] = value, 0
        if value == best[d]:
            ways[d] += 1  # viz: pass
    return list(zip(best, ways))


def main():
    data = list(map(int, sys.stdin.read().split()))
    m, n = data[0], data[1]
    for value, ways in best_passes(m, data[2:2 + 2 * n:2], data[3:3 + 2 * n:2]):
        print(value, ways)


main()
