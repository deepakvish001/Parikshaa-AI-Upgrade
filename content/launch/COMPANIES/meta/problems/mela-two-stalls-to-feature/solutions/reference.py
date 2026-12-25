import sys


def best_pair(n, g, c, rating, kind):
    # Stalls are 1..n (index 0 is unused). Return (score, i, j), or None if no pair is allowed.
    none = float("-inf")
    top, top_kind, top_at = none, 0, 0
    other, other_kind, other_at = none, 0, 0
    best = None
    for j in range(g + 1, n + 1):
        i = j - g
        key = rating[i] + c * i
        if kind[i] == top_kind:
            if key > top:
                top, top_at = key, i  # viz: add
        elif key > top:
            other, other_kind, other_at = top, top_kind, top_at
            top, top_kind, top_at = key, kind[i], i  # viz: add2
        elif key > other:
            other, other_kind, other_at = key, kind[i], i  # viz: add3
        left, at = (top, top_at) if kind[j] != top_kind else (other, other_at)
        if at:
            score = left + rating[j] - c * j  # viz: score
            if best is None or score > best[0]:
                best = (score, at, j)
    return best


def main():
    data = sys.stdin.read().split()
    n, g, c = map(int, data[:3])
    rating = [0] + [int(x) for x in data[3:3 + n]]
    kind = [0] + [int(x) for x in data[3 + n:3 + 2 * n]]
    best = best_pair(n, g, c, rating, kind)
    if best is None:
        print("NONE")
    else:
        print(*best)


main()
