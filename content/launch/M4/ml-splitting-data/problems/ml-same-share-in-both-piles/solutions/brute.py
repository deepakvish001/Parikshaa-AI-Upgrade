import sys


def fair_test_rows(labels, keys, take):
    n = len(labels)
    classes = sorted(set(labels))
    counts, rest = [], []
    for c in classes:
        size = sum(1 for x in labels if x == c)
        counts.append(take * size // n)
        rest.append(take * size % n)
    while sum(counts) < take:
        best = 0
        for i in range(len(classes)):
            if rest[i] > rest[best]:
                best = i
        counts[best] += 1
        rest[best] = -1
    chosen = []
    for c, many in zip(classes, counts):
        mine = sorted((keys[i], i) for i in range(n) if labels[i] == c)
        chosen += [i for _, i in mine[:many]]
    return counts, sorted(chosen)


def main():
    data = list(map(int, sys.stdin.read().split()))
    at = 1
    for _ in range(data[0]):
        n, take = data[at], data[at + 1]
        at += 2
        labels = data[at:at + n]
        at += n
        keys = data[at:at + n]
        at += n
        counts, rows = fair_test_rows(labels, keys, take)
        print(*counts)
        print(*rows)


main()
