import sys


def swap_table(items, m):
    # items: (residue, cost). table[c][r]: the least cost of c items whose residues add to r
    INF = 1 << 60
    table = [[INF] * m for _ in range(m)]
    table[0][0] = 0
    used = 0
    for residue, cost in items:
        used = min(used + 1, m - 1)
        for c in range(used, 0, -1):
            old, new = table[c - 1], table[c]
            for r in range(m):
                x = old[r - residue] + cost
                if x < new[r]:
                    new[r] = x
    return table


def best_total(cards, k, m, want):
    # Return the largest total of exactly k cards that leaves want, or None.
    INF = 1 << 60
    cards = sorted(cards, reverse=True)
    total = sum(cards[:k])

    def few(part, sign):
        # the first m - 1 cards of every remainder are enough
        kept, items = [0] * m, []
        for x in part:
            if kept[x % m] < m - 1:
                kept[x % m] += 1
                items.append((x % m, sign * x))  # viz: keep
        return items

    out = swap_table(few(reversed(cards[:k]), 1), m)
    into = swap_table(few(cards[k:], -1), m)
    best = INF
    for c in range(m):
        for r in range(m):
            back = (want - total + r) % m
            best = min(best, out[c][r] + into[c][back])
    return None if best > INF // 2 else total - best


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, k, m, want = data[:4]
    answer = best_total(data[4:], k, m, want)
    print("IMPOSSIBLE" if answer is None else answer)


main()
