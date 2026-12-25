import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    pairs = [(data[2 + 2 * i], data[3 + 2 * i]) for i in range(m)]

    def best(skip_edge, skip_vet):
        up = list(range(n + 1))
        v = [1] * (n + 1)
        e = [0] * (n + 1)

        def find(x):
            while up[x] != x:
                up[x] = up[up[x]]
                x = up[x]
            return x

        half = []
        for i, (a, b) in enumerate(pairs):
            if i == skip_edge:
                continue
            if a == skip_vet:
                half.append(b)
            elif b == skip_vet:
                half.append(a)
            else:
                x, y = find(a), find(b)
                if x != y:
                    up[y] = x
                    v[x] += v[y]
                    e[x] += e[y]
                e[x] += 1
        for a in half:
            e[find(a)] += 1
        return sum(min(v[x], e[x]) for x in range(1, n + 1) if x != skip_vet and find(x) == x)

    top = best(-1, 0)
    for i, (a, b) in enumerate(pairs):
        print("".join("1" if 1 + best(i, x) == top else "0" for x in (a, b)))


main()
