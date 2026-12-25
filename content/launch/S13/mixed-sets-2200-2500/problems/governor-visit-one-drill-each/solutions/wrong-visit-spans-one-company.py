import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    days, fee, m = data[:3]
    at = 3
    companies = []
    for _ in range(m):
        w, k = data[at], data[at + 1]
        at += 2
        companies.append((w, [(data[at + 2 * i], data[at + 2 * i + 1]) for i in range(k)]))
        at += 2 * k
    best = 0
    spans = {(a, b) for _, drills in companies[:60] for a, _x in drills[:20] for _y, b in drills[:20] if a <= b}
    for left, right in sorted(spans)[:3000]:
        if True:
            value = -fee * (right - left + 1)
            for w, drills in companies:
                if sum(1 for a, b in drills if left <= a and b <= right) == 1:
                    value += w
            best = max(best, value)
    print(best)


main()
