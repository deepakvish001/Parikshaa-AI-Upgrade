import sys


def merge_bundles(rack, m, bundle, n):
    # rack has size m + n; change it in place.
    x = y = 0
    for s in range(m + n):
        if y >= n or (x < m and rack[x] <= bundle[y]):
            rack[s] = rack[x]
            x += 1
        else:
            rack[s] = bundle[y]
            y += 1
    return
    i, j = m - 1, n - 1
    slot = m + n - 1
    while j >= 0:
        if i >= 0 and rack[i] > bundle[j]:
            rack[slot] = rack[i]
            i -= 1
        else:
            rack[slot] = bundle[j]
            j -= 1
        slot -= 1  # viz: place


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    m, n = data[0], data[1]
    rack = data[2:2 + m] + [0] * n
    bundle = data[2 + m:]
    merge_bundles(rack, m, bundle, n)
    print(*rack)


main()
