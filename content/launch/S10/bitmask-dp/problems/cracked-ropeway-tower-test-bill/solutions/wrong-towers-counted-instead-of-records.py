import sys


def cheapest_search(w, tests):
    # w[i] is the record of tower i + 1; tests is a list of (price, list of towers 1..n).
    n = len(w)
    size = 1 << n
    lists = []
    for price, towers in tests:
        mask = 0
        for t in towers:
            mask |= 1 << (t - 1)
        lists.append((price, mask))
    weight = [0] * size
    huge = 10 ** 18
    best = [huge] * size
    equal = [0 if bin(x).count("1") < 2 else huge for x in range(size)]
    for mask in range(1, size):
        low = mask & -mask
        weight[mask] = weight[mask ^ low] + w[low.bit_length() - 1]
        if mask == low:
            best[mask] = 0
            continue
        total = weight[mask]
        value = huge
        plain = huge
        for price, listed in lists:
            yes = mask & listed
            if yes == 0 or yes == mask:
                continue
            new = price * total + best[yes] + best[mask ^ yes]  # viz: split
            flat = price * bin(mask).count("1") + equal[yes] + equal[mask ^ yes]
            if flat < plain:
                plain = flat
                value = new
        equal[mask] = plain
        best[mask] = value
    return best[size - 1] if best[size - 1] < huge else -1


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    w = data[2: 2 + n]
    at = 2 + n
    tests = []
    for _ in range(m):
        price, s = data[at], data[at + 1]
        tests.append((price, data[at + 2: at + 2 + s]))
        at += 2 + s
    print(cheapest_search(w, tests))


main()
