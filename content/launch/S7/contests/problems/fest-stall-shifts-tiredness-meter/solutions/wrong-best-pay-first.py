import sys


def main():
    data = sys.stdin.read().split()
    k = int(data[1])
    p = [int(x) for x in data[2:]]
    n = len(p)
    work = [False] * n
    total = 0
    for i in sorted(range(n), key=lambda i: -p[i]):
        work[i] = True
        meter = 0
        for w in work:
            meter = meter + 1 if w else max(0, meter - 2)
            if meter > k:
                work[i] = False
                break
        if work[i]:
            total += p[i]
    print(total)


main()
