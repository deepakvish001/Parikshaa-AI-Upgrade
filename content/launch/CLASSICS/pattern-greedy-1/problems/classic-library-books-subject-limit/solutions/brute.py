import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, m, c = data[0], data[1], data[2]
    values = data[3:3 + n]
    labels = data[3 + n:]
    best = 0
    for mask in range(1 << n):
        chosen = [i for i in range(n) if mask >> i & 1]
        if len(chosen) > m:
            continue
        subjects = [labels[i] for i in chosen]
        if any(subjects.count(s) > c for s in subjects):
            continue
        best = max(best, sum(values[i] for i in chosen))
    print(best)


main()
