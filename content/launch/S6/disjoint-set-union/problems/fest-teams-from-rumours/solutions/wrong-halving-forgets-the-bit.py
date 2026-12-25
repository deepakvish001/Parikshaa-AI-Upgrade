import sys


def main():
    data = iter(sys.stdin.read().split())
    n, q = int(next(data)), int(next(data))
    parent = list(range(n + 1))
    size = [1] * (n + 1)
    odd = [0] * (n + 1)

    def root(x):
        total = 0
        while parent[x] != x:
            total ^= odd[x]
            # path halving that forgets to add the parent's bit
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x, total

    groups, false = n, 0
    for _ in range(q):
        t, a, b = int(next(data)), int(next(data)), int(next(data))
        ra, pa = root(a)
        rb, pb = root(b)
        if t == 3:
            print("unknown" if ra != rb else "different" if pa != pb else "same")
        elif ra == rb:
            false += (pa ^ pb) != t - 1
        else:
            if size[ra] < size[rb]:
                ra, rb = rb, ra
            parent[rb] = ra
            odd[rb] = pa ^ pb ^ (t - 1)
            size[ra] += size[rb]
            groups -= 1
    print(false, pow(2, groups, 1000000007))


main()
