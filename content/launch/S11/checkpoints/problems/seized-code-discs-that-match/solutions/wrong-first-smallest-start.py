import sys


def least_rotation(d):
    m = len(d)
    i, j, same = 0, 1, 0
    while i < m and j < m and same < m:
        a, b = d[(i + same) % m], d[(j + same) % m]
        if a == b:
            same += 1
            continue
        if a > b:
            i += same + 1
        else:
            j += same + 1
        if i == j:
            j += 1
        same = 0
    start = min(i, j)
    return tuple(d[start:] + d[:start])


def matching_pairs(k, discs):
    # discs is a list of lists. Return the number of matching pairs.
    seen = {}
    total = 0
    for disc in discs:
        m = len(disc)
        diff = [(disc[(t + 1) % m] - disc[t]) % k for t in range(m)]  # viz: diff
        turned = [(-x) % k for x in reversed(diff)]
        cut = lambda d: tuple(d[d.index(min(d)):] + d[:d.index(min(d))])
        name = min(cut(diff), cut(turned))
        total += seen.get(name, 0)
        seen[name] = seen.get(name, 0) + 1  # viz: group
    return total


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k = data[0], data[1]
    discs, at = [], 2
    for _ in range(n):
        m = data[at]
        discs.append(data[at + 1:at + 1 + m])
        at += 1 + m
    print(matching_pairs(k, discs))


main()
