import sys


def main():
    data = sys.stdin.read().split()
    n, p, q, d = map(int, data[:4])
    slots = [(data[4 + 3 * i], int(data[5 + 3 * i]), int(data[6 + 3 * i])) for i in range(n)]
    edges = sorted({x for _, a, b in slots for x in (a, b)})
    for t in sorted({a for _, a, _ in slots}):
        good = True
        for x in [t] + [e for e in edges if t < e < t + d]:
            s = sum(1 for c, a, b in slots if c == "S" and a <= x < b)
            u = sum(1 for c, a, b in slots if c == "A" and a <= x < b)
            if s < p or u < q:
                good = False
                break
        if good:
            print(t)
            return
    print(-1)


main()
