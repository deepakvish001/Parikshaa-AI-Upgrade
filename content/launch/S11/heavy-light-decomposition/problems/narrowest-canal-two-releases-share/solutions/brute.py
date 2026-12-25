import sys


def main():
    data = iter(sys.stdin.read().split())
    n, q = int(next(data)), int(next(data))
    up = [0, 0] + [int(next(data)) for _ in range(n - 1)]
    width = [0, 0] + [int(next(data)) for _ in range(n - 1)]

    def canals(a, b):
        chain = []
        while a:
            chain.append(a)
            a = up[a]
        other = []
        while b not in chain:
            other.append(b)
            b = up[b]
        return set(chain[:chain.index(b)] + other)

    for _ in range(q):
        if next(data) == "1":
            i, w = int(next(data)), int(next(data))
            width[i] = w
        else:
            a, b, c, d = [int(next(data)) for _ in range(4)]
            both = canals(a, b) & canals(c, d)
            print(min((width[x] for x in both), default=-1))


main()
