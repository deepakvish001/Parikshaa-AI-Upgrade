import sys


def count_cuts(n, a):
    # a[i] is the shade of tile i + 1. Return the number of choices (i, j, r).
    prefix = [0]
    for v in a:
        prefix.append(prefix[-1] ^ v)
    m = n + 1
    order = list(range(m))
    starts = [0]
    total = 0
    for h in range(max(prefix).bit_length() - 1, max(-1, max(prefix).bit_length() - 16), -1):
        bits = [p >> h & 1 for p in prefix]
        upto = [[0] * m, [0] * m]
        seen = [0, 0]
        for i in range(m):
            seen[bits[i]] += 1
            upto[0][i] = seen[0]
            upto[1][i] = seen[1]
        new_order = []
        new_starts = []
        ends = starts[1:] + [m]
        for first, last in zip(starts, ends):
            count = [0, 0]
            summed = [0, 0]
            parts = ([], [])
            for at in range(first, last):
                r = order[at]
                own = bits[r]
                other = 1 - own
                total += count[other] * upto[other][r] - summed[other]  # viz: pair
                count[own] += 1
                summed[own] += upto[own][r]
                parts[own].append(r)
            for part in parts:
                if part:
                    new_starts.append(len(new_order))
                    new_order += part
        order, starts = new_order, new_starts
    return total


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    print(count_cuts(n, [int(v) for v in data[1:]]))


main()
