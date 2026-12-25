import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[:2]
    a = data[2:2 + n]
    rest = data[2 + n:]
    for j in range(q):
        t, x, y, h = rest[4 * j:4 * j + 4]
        if t == 1:
            a[x - 1] = y
            continue
        record = h
        found = []
        for v in a[x - 1:y]:
            if v > record:
                record = v
                found.append(v - h)
        print(len(found), sum(found))


main()
