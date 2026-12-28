import sys


def best(a, w, E):
    n = len(a)
    found = []

    def go(j, p, q, total):
        if j == n:
            found.append((p * q, p, total))
            return
        for k in range(-E, E + 1):
            go(j + 1, max(p, a[j] / 2 ** k), max(q, w[j] * 2 ** k), total + abs(k))

    go(0, 0, 0, 0)
    return min(found)


def main():
    data = [int(v) for v in sys.stdin.read().split()]
    at = 1
    for _ in range(data[0]):
        n, E = data[at], data[at + 1]
        at += 2
        a = data[at:at + n]
        w = data[at + n:at + 2 * n]
        at += 2 * n
        print("%.9f %.9f %d" % best(a, w, E))


main()
