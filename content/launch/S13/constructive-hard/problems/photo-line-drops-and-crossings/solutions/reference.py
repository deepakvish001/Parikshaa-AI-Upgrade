import sys


def make_counts(n, d, k):
    # counts from the right: e[j] <= j, sum k, and d places with e[j] < e[j + 1]; None if impossible
    up = d <= n - 1 - d
    few, many = min(d, n - 1 - d), max(d, n - 1 - d)
    low, high = [0], [0]
    for group in range(few + 1):
        steps = many // (few + 1) + (group < many % (few + 1))
        signs = [not up] * steps + ([up] if group < few else [])
        for rises in signs:
            low.append(low[-1] + 1 if rises else 0)
            high.append(len(high) if rises else high[-1])
    if not sum(low) <= k <= sum(high):
        return None
    good, bad = 0, n + 1
    while bad - good > 1:
        t = (good + bad) // 2
        if sum(min(a + t, b) for a, b in zip(low, high)) <= k:
            good = t
        else:
            bad = t
    e = [min(a + good, b) for a, b in zip(low, high)]
    rest = k - sum(e)
    for j in sorted(range(n), key=lambda j: (-e[j], j)):
        if rest and e[j] < high[j]:
            e[j] += 1
            rest -= 1
    return e


def photo_line(n, d, k):
    # Return the list of ranks, or None if there is no such line.
    e = make_counts(n, d, k)
    if e is None:
        return None
    tree = [i & -i for i in range(n + 1)]
    top = 1 << n.bit_length()
    line = []
    for j in range(n - 1, -1, -1):
        rank, skip, step = 0, e[j], top
        while step:
            if rank + step <= n and tree[rank + step] <= skip:
                rank += step
                skip -= tree[rank]
            step >>= 1
        rank += 1
        line.append(rank)  # viz: player
        i = rank
        while i <= n:
            tree[i] -= 1
            i += i & -i
    return line


def main():
    n, d, k = map(int, sys.stdin.read().split())
    line = photo_line(n, d, k)
    print(-1 if line is None else " ".join(map(str, line)))


main()
