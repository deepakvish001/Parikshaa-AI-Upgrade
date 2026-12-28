import sys


def lazy_gap(truth, guess):
    n = len(truth)
    right = 0
    for a, b in zip(truth, guess):
        if a == b:
            right += 1
    lazy_kind, lazy_size = None, 0
    rates = []
    for kind in sorted(set(truth)):
        size = hits = 0
        for a, b in zip(truth, guess):
            if a == kind:
                size += 1
                if b == kind:
                    hits += 1
        rates.append(hits / size)
        if size > lazy_size:
            lazy_kind, lazy_size = kind, size
    return right / n, lazy_kind, lazy_size / n, sum(rates) / len(rates)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        at += 1
        truth = [int(x) for x in data[at:at + n]]
        at += n
        guess = [int(x) for x in data[at:at + n]]
        at += n
        print("%.6f %d %.6f %.6f" % lazy_gap(truth, guess))


main()
