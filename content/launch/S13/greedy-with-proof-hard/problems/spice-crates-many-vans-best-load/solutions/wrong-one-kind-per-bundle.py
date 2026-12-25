import sys


def best_load(sizes, kinds, vans):
    # kinds holds (g, v, c): size number from 1, rupees, how many. Return the largest earning.
    z = len(sizes)
    places = [0] * z
    for room in vans:
        for g in range(z - 1, -1, -1):
            if room >= sizes[g]:
                places[g] += room // sizes[g]
                room %= sizes[g]
    own = [[] for _ in range(z)]
    for g, v, c in kinds:
        own[g - 1].append((v, c))
    total = 0
    bundles = []  # runs (value, how many) of the size at hand
    for g in range(z):
        runs = sorted(bundles + own[g], reverse=True)
        free = places[g]
        ratio = sizes[g + 1] // sizes[g] if g + 1 < z else 1
        bundles = []
        filled = worth = 0  # the bundle that is not full yet
        for value, many in runs:
            taken = min(many, free)
            free -= taken
            total += taken * value  # viz: load
            many -= taken
            if filled > 0 and many > 0:
                bundles.append((worth, 1))
                filled = worth = 0
            if filled > 0 and many > 0:
                part = min(many, ratio - filled)
                filled += part
                worth += part * value
                many -= part
                if filled == ratio:
                    bundles.append((worth, 1))
                    filled = worth = 0
            if many >= ratio:
                bundles.append((value * ratio, many // ratio))
                many %= ratio
            if many > 0:
                filled = many
                worth = many * value
        if filled > 0:
            bundles.append((worth, 1))
    return total


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    z, n, m = data[0], data[1], data[2]
    at = 3 + z
    end = at + 3 * n
    kinds = list(zip(data[at:end:3], data[at + 1:end:3], data[at + 2:end:3]))
    print(best_load(data[3:at], kinds, data[end:end + m]))


main()
