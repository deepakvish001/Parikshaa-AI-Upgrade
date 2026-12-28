import sys


def box(v, g):
    k = v // g
    if 2 * (v - k * g) >= g:
        k += 1
    return k


def twins(a, b, grid):
    for x, y, g in zip(a, b, grid):
        if box(x, g) != box(y, g):
            return False
    return True


def clean_train(train, test, grid):
    kept = []
    for i, row in enumerate(train):
        if not any(twins(row, other, grid) for other in test):
            kept.append(i)
    seen = 0
    for other in test:
        if any(twins(row, other, grid) for row in train):
            seen += 1
    return kept, seen


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    at = 1
    for _ in range(data[0]):
        n, m, d = data[at:at + 3]
        at += 3
        grid = data[at:at + d]
        at += d
        rows = []
        for _ in range(n + m):
            rows.append(data[at:at + d])
            at += d
        kept, seen = clean_train(rows[:n], rows[n:], grid)
        print(n - len(kept), seen)
        print(" ".join(map(str, kept)) if kept else "-1")


main()
