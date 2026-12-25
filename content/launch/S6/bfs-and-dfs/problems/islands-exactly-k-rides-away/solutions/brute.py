import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, m, s, k = data[:4]
    done = {s}
    ring = {s}
    for step in range(k):
        if not ring:
            break
        new = set()
        for i in range(m):
            a, b = data[4 + 2 * i], data[5 + 2 * i]
            if a in ring and b not in done:
                new.add(b)
            if b in ring and a not in done:
                new.add(a)
        done |= new
        ring = new
    print(len(ring))


main()
