import sys


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, k = data[:2]
    gain = [0] + data[2:n + 2]
    near = [{} for _ in range(n + 1)]
    for i in range(2, n + 1):
        p, t = data[n + 2 * i - 2:n + 2 * i]
        near[i][p] = near[p][i] = t
    pairs = {}
    for m in range(1, n + 1):
        for a in near[m]:
            pairs[min(a, m), max(a, m)] = gain[a] + gain[m] - near[m][a]
            if len(near[m]) < 300:
                for b in near[m]:
                    if a < b:
                        pairs[a, b] = gain[a] + gain[b] - near[m][a] - near[m][b]
    order = sorted(pairs, key=lambda q: -pairs[q])
    best = None
    for skip in range(min(len(order), 12)):
        used, total, made = set(), 0, 0
        for a, b in order[skip:]:
            if made < k and a not in used and b not in used:
                used |= {a, b}
                total += pairs[a, b]
                made += 1
        if made == k and (best is None or total > best):
            best = total
    print(best)


main()
