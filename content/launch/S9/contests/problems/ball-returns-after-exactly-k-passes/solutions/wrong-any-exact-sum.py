import sys


def fewest_swaps(n, k, p):
    # p[i] is the player that player i passes to; p[0] is not used.
    seen = [False] * (n + 1)
    lengths = []
    for start in range(1, n + 1):
        size, at = 0, start
        while not seen[at]:
            seen[at] = True
            at = p[at]
            size += 1
        if size:
            lengths.append(size)
    first = lengths[0]
    if first >= k:
        return 0 if first == k else 1
    need = k - first
    others = sorted(lengths[1:], reverse=True)
    least, have = 0, 0
    while have < need:
        have += others[least]  # viz: take
        least += 1
    fewest = [0] + [n + 1] * need
    for size in sorted(set(others), reverse=True):
        left, take = others.count(size), 1
        while left:
            t = min(take, left)  # t equal circles used as one bundle
            w = size * t
            if w <= need:
                fewest[w:] = map(min, fewest[w:], [c + t for c in fewest[: need + 1 - w]])  # viz: pack
            left -= t
            take *= 2
    return fewest[need] if fewest[need] <= n else least + 1


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    print(fewest_swaps(n, k, [0] + [int(x) for x in data[2:]]))


main()
