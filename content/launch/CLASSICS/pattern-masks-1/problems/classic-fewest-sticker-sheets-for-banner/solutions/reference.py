import sys


def min_sheets(target, sheets):
    # Return the fewest sheets that spell target, or -1.
    m = len(target)
    need = {}
    for i, c in enumerate(target):
        need[c] = need.get(c, 0) | (1 << i)
    by_letter = {c: [] for c in need}
    for word in sorted(set("".join(sorted(s)) for s in sheets)):
        useful = [(c, word.count(c)) for c in sorted(set(word)) if c in need]
        for c, _ in useful:
            by_letter[c].append(useful)
    full = (1 << m) - 1
    far = m + 1
    best = [far] * (full + 1)
    best[0] = 0
    for mask in range(full):
        used = best[mask] + 1
        if used > far:
            continue
        first = (~mask & (mask + 1)).bit_length() - 1
        for sheet in by_letter[target[first]]:
            after = mask
            for c, k in sheet:
                free = need[c] & ~after
                while k and free:
                    after |= free & -free
                    free &= free - 1
                    k -= 1
            best[after] = min(best[after], used)  # viz: peel
    return best[full] if best[full] < far else -1


def main():
    data = sys.stdin.read().split()
    print(min_sheets(data[0], data[2:]))


main()
