import sys


def best_visit(days, fee, companies):
    # companies[i] = (w, drills); drills is a list of (a, b). Return the largest value.
    starts = [[] for _ in range(days + 1)]
    for c, (w, drills) in enumerate(companies):
        for a, b in drills:
            starts[a].append((b, c))
    size = 1
    while size < days + 2:
        size *= 2
    total = [0] * (2 * size)
    top = [0] * (2 * size)

    def add(day, change):
        p = day + size
        s = total[p] + change
        total[p] = s
        top[p] = s if s > 0 else 0
        while p > 1:
            p >>= 1
            q = p + p
            s = total[q]
            t = s + top[q + 1]
            total[p] = s + total[q + 1]
            s = top[q]
            top[p] = s if s > t else t

    none = days + 1
    first = [none] * len(companies)
    second = [none] * len(companies)
    best = 0
    for left in range(days, 0, -1):
        add(left, -fee)
        for b, c in starts[left]:
            w = companies[c][0]
            r1, r2 = first[c], second[c]
            if b < r1:
                add(b, w)
                add(r1, -2 * w)
                add(r2, w)
            elif b < r2:
                add(b, -w)
                add(r2, w)
            first[c], second[c] = min(b, r1), min(max(b, r1), r2)  # viz: drill
        if top[1] > best:
            best = top[1]
    return best


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    days, fee, m = data[:3]
    at = 3
    companies = []
    for _ in range(m):
        w, k = data[at], data[at + 1]
        at += 2
        part = data[at:at + 2 * k]
        companies.append((w, list(zip(part[::2], part[1::2]))))
        at += 2 * k
    print(best_visit(days, fee, companies))


main()
