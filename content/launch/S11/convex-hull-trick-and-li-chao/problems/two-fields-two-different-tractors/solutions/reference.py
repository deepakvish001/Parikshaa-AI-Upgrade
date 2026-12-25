import sys


def hull_of(lines):
    kept, left = [], []
    for line in sorted(lines):
        m, c = -line[0], line[1]
        if kept and kept[-1][0] == m:
            left.append(line)
            continue
        while len(kept) >= 2:
            m1, c1 = kept[-2][0], kept[-2][1]
            m2, c2 = kept[-1][0], kept[-1][1]
            if (c - c1) * (m1 - m2) > (c2 - c1) * (m1 - m):
                break
            gone = kept.pop()
            left.append((-gone[0], gone[1], gone[2]))
        kept.append((m, c, line[2]))  # viz: push
    return kept, left


def lowest(hull, x):
    lo, hi = 0, len(hull) - 1
    while lo < hi:
        mid = (lo + hi) // 2
        if hull[mid + 1][0] * x + hull[mid + 1][1] < hull[mid][0] * x + hull[mid][1]:
            lo = mid + 1
        else:
            hi = mid
    return lo


def two_fields(n, q, fee, rate, a, b):
    # Return the list of q smallest totals.
    hull, rest = hull_of([(-rate[i], fee[i], i) for i in range(n)])
    second = hull_of(rest)[0] if rest else []

    def two(x):
        k = lowest(hull, x)
        m, c, who = hull[k]
        other = 10 ** 30
        for j in (k - 1, k + 1):
            if 0 <= j < len(hull):
                other = min(other, hull[j][0] * x + hull[j][1])
        if second:
            line = second[lowest(second, x)]
            other = min(other, line[0] * x + line[1])
        return m * x + c, who, other

    answers = []
    for i in range(q):
        first_a, who_a, next_a = two(a[i])
        first_b, who_b, next_b = two(b[i])
        if who_a != who_b:
            total = first_a + first_b
        else:
            total = min(first_a + next_b, next_a + first_b)
        answers.append(total)  # viz: farmer
    return answers


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    cards = [int(v) for v in data[2:2 + 2 * n]]
    asks = [int(v) for v in data[2 + 2 * n:]]
    print("\n".join(map(str, two_fields(n, q, cards[0::2], cards[1::2], asks[0::2], asks[1::2]))))


main()
