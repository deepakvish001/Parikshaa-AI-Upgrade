import sys
from math import isqrt


def tray_totals(value, mint, events):
    # value and mint are 0-based; an event is (type, a, b) as in the input. Return the totals.
    n = len(value)
    limit = isqrt(n)
    width = limit + 1
    blocks = (n - 1) // width + 1
    trays = [[] for _ in range(n + 1)]
    for i, m in enumerate(mint):
        trays[m].append(i)
    heavy = {}
    for m in range(1, n + 1):
        if len(trays[m]) > limit:
            inside = [0] * blocks
            for i in trays[m]:
                inside[i // width] += 1
            heavy[m] = inside
    total = [sum(value[i:i + width]) for i in range(0, n, width)]
    added = [0] * (n + 1)
    out = []

    def plain(low, high):
        return sum(value[low:high]) + sum(map(added.__getitem__, mint[low:high]))

    for t, a, b in events:
        if t == 1:
            added[a] += b  # viz: raise
            if a in heavy:
                total = [s + (b if c else 0) for s, c in zip(total, heavy[a])]
            else:
                for i in trays[a]:
                    total[i // width] += b
        else:
            low, high = a - 1, b - 1
            first, last = low // width, high // width
            if first == last:
                answer = plain(low, high + 1)
            else:
                answer = plain(low, (first + 1) * width) + sum(total[first + 1:last]) + plain(last * width, high + 1)
            out.append(answer)  # viz: ask
    return out


def main():
    data = iter(map(int, sys.stdin.read().split()))
    n, q = next(data), next(data)
    value = [next(data) for _ in range(n)]
    mint = [next(data) for _ in range(n)]
    events = [(next(data), next(data), next(data)) for _ in range(q)]
    print(*tray_totals(value, mint, events), sep="\n")


main()
