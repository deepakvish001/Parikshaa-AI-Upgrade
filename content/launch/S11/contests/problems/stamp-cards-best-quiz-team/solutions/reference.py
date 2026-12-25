import sys


def best_teams(n, k, w, c):
    # w has k marks, c has n card numbers. Return (score, teams).
    size = 1 << k
    have = [0] * size
    for x in c:
        have[x] += 1
    for j in range(k):
        b = 1 << j
        for s in range(0, size, 2 * b):
            have[s:s + b] = map(sum, zip(have[s:s + b], have[s + b:s + 2 * b]))  # viz: merge
    value = [0]
    for x in w:
        value += [v + x for v in value]
    best, many = 0, 0
    for m in range(size):
        if have[m] >= 2:
            if value[m] > best:
                best, many = value[m], 0
            if value[m] == best:
                many += have[m] * (have[m] - 1) // 2
    return best, many


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    w = [int(x) for x in data[2:2 + k]]
    c = [int(x) for x in data[2 + k:2 + k + n]]
    print(*best_teams(n, k, w, c))


main()
