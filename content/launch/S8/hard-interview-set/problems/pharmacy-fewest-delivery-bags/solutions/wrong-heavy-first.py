import sys


def fewest_bags(weight, cap, pairs):
    n = len(weight)
    enemy = [0] * n
    for a, b in pairs:
        enemy[a - 1] |= 1 << (b - 1)
        enemy[b - 1] |= 1 << (a - 1)
    full = 1 << n
    total = [0] * full
    fits = [True] * full
    for s in range(1, full):
        low = (s & -s).bit_length() - 1
        rest = s & (s - 1)
        total[s] = total[rest] + weight[low]
        fits[s] = fits[rest] and total[s] <= cap and not enemy[low] & rest
    bags = []
    for i in sorted(range(n), key=lambda x: -weight[x]):
        for j, bag in enumerate(bags):
            if fits[bag | 1 << i]:
                bags[j] |= 1 << i
                break
        else:
            bags.append(1 << i)
    return len(bags)
    best = [0] * full
    for s in range(1, full):
        low = s & -s
        rest = s ^ low
        sub = rest
        found = n
        while True:
            if fits[sub | low] and best[rest ^ sub] + 1 < found:
                found = best[rest ^ sub] + 1
            if not sub:
                break
            sub = (sub - 1) & rest
        best[s] = found  # viz: set
    return best[full - 1]


def main():
    d = list(map(int, sys.stdin.read().split()))
    n, m, cap = d[:3]
    pairs = [(d[3 + n + 2 * i], d[4 + n + 2 * i]) for i in range(m)]
    print(fewest_bags(d[3:3 + n], cap, pairs))


main()
