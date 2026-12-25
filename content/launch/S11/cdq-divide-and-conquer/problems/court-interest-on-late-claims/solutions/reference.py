import sys


def interest_due(entries):
    # entries: list of (kind, a, b, c). Return the answers to the kind 2 entries, in order.
    n = len(entries)
    top = 100000
    sum_w = [0] * (top + 1)
    sum_wd = [0] * (top + 1)
    day = [e[1] for e in entries]
    got = [0] * n
    order = list(range(n))
    width = 1
    while width < n:
        for lo in range(0, n - width, 2 * width):
            mid, hi = lo + width, min(lo + 2 * width, n)
            left = order[lo:mid]
            i = 0
            used = []
            for j in order[mid:hi]:
                kind, limit, low, high = entries[j]
                if kind != 2:
                    continue
                while i < width and day[left[i]] <= limit:
                    k_, d, court, w = entries[left[i]]
                    i += 1
                    if k_ != 1:
                        continue
                    used.append(court)
                    wd = w * d
                    while court <= top:
                        sum_w[court] += w
                        sum_wd[court] += wd
                        court += court & -court
                a = b = 0
                k = high
                while k:
                    a += sum_w[k]
                    b += sum_wd[k]
                    k &= k - 1
                k = low - 1
                while k:
                    a -= sum_w[k]
                    b -= sum_wd[k]
                    k &= k - 1
                got[j] += limit * a - b  # viz: ask
            for k in used:
                while k <= top and sum_w[k]:
                    sum_w[k] = 0
                    sum_wd[k] = 0
                    k += k & -k
            order[lo:hi] = sorted(order[lo:hi], key=day.__getitem__)
        width *= 2
    return [got[i] for i in range(n) if entries[i][0] == 2]


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    entries = [tuple(data[i:i + 4]) for i in range(1, 4 * data[0] + 1, 4)]
    print(*interest_due(entries), sep="\n")


main()
