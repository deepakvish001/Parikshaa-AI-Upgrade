import sys


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    ring = list(range(1, n + 1))
    for j in range(q):
        t, a, b = (int(x) for x in data[2 + 3 * j:5 + 3 * j])
        if t == 1:
            k = a % n
            if k:
                ring = ring[n - k:] + ring[:n - k]
        elif t == 2:
            ring.reverse()
        elif t == 3:
            ring[a - 1], ring[b - 1] = ring[b - 1], ring[a - 1]
        elif t == 4:
            print(ring[a - 1])
        else:
            print(ring.index(a) + 1)


main()
