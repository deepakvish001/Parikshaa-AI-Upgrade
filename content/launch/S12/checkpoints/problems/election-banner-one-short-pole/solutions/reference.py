import sys


def best_banner(h):
    n = len(h)
    before = list(range(-1, n - 1))
    after = list(range(1, n + 1))
    order = sorted(range(n), key=lambda i: (h[i], i), reverse=True)
    best = 0
    for j in order:
        a, c = before[j], after[j]
        aa = before[a] if a >= 0 else -1
        cc = after[c] if c < n else n
        for left, right in ((aa, c), (a, cc)):
            width = right - left - 1
            if width >= 2 and width * h[j] > best:
                best = width * h[j]
        if a >= 0:
            after[a] = c  # viz: drop
        if c < n:
            before[c] = a
    return best


def main():
    data = sys.stdin.read().split()
    h = [int(x) for x in data[1:]]
    print(best_banner(h))


main()
