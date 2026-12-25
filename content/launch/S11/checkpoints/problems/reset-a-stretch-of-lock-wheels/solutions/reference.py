import sys


def fewest_turns(k, a, queries):
    # queries is a list of (l, r), 1-based. Return one answer per question.
    n = len(a)
    gap = [(a[i] - a[i - 1]) % k if i else 0 for i in range(n)]
    values = sorted(set(gap))
    rank = {v: i for i, v in enumerate(values)}
    size = len(values)
    left, right, count, total = [0], [0], [0], [0]
    roots = [0]
    whole = [0]
    for i in range(n):
        v, pos = gap[i], rank[gap[i]]
        old, lo, hi = roots[-1], 0, size - 1
        new = len(count)
        roots.append(new)
        while True:
            left.append(left[old]); right.append(right[old])
            count.append(count[old] + 1); total.append(total[old] + v)
            if lo == hi:
                break
            node = len(count) - 1
            mid = (lo + hi) // 2
            if pos <= mid:
                left[node] = node + 1
                old, hi = left[old], mid
            else:
                right[node] = node + 1
                old, lo = right[old], mid + 1
        whole.append(whole[-1] + v)

    def smallest(u, w, c):
        lo, hi, got = 0, size - 1, 0
        while lo < hi:
            here = count[left[w]] - count[left[u]]
            mid = (lo + hi) // 2
            if c <= here:
                u, w, hi = left[u], left[w], mid
            else:
                c -= here
                got += total[left[w]] - total[left[u]]
                u, w, lo = right[u], right[w], mid + 1
        return got + c * values[lo]

    answers = []
    for l, r in queries:
        x, y = sorted((a[l - 1] % k, -a[r - 1] % k))
        inner = r - l
        everything = whole[r] - whole[l] + x + y  # viz: sum
        need = inner + 2 - everything // k
        best = None
        for taken, extra in ((0, 0), (1, x), (2, x + y)):
            rest = need - taken
            if 0 <= rest <= inner:
                value = extra + (smallest(roots[l], roots[r], rest) if rest else 0)
                if best is None or value < best:
                    best = value  # viz: pick
        answers.append(best)
    return answers


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q, k = data[:3]
    a = data[3:3 + n]
    rest = data[3 + n:]
    queries = [(rest[2 * i], rest[2 * i + 1]) for i in range(q)]
    print("\n".join(map(str, fewest_turns(k, a, queries))))


main()
