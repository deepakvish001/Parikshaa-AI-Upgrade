import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    scores = data[2:2 + n]
    record = 0
    for v in scores:
        record = (record * 31 + v + 1) % 1000003
    pos = 2 + n
    for _ in range(q):
        kind, limit = data[pos], data[pos + 1]
        pos += 2
        if kind == 1:
            c = sum(1 for v in scores if v >= limit)
        elif kind == 2:
            c = sum(1 for v in scores if v < limit)
        elif kind == 3:
            c = sum(1 for v in scores if v % limit == 0)
        else:
            c = n - scores.count(limit)
        print(c, record)


main()
