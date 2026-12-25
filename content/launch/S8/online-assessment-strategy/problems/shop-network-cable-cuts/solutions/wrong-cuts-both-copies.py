import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, m = data[0], data[1]
    cables = [(data[3 + 2 * i], data[4 + 2 * i]) for i in range(m)]
    cuts = [c - 1 for c in data[3 + 2 * m:]]
    parent = list(range(n + 1))
    size = [1] * (n + 1)

    def root(x):
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x

    def join(a, b):
        a, b = root(a), root(b)
        if a == b:
            return
        if size[a] < size[b]:
            a, b = b, a
        parent[b] = a
        size[a] += size[b]

    # A cable is remembered by its two machines, so a second copy vanishes with it.
    gone = {frozenset(cables[c]) for c in cuts}
    for a, b in cables:
        if frozenset((a, b)) not in gone:
            join(a, b)
    answer = []
    for c in reversed(cuts):
        answer.append(n - size[root(1)])
        join(*cables[c])
    print("\n".join(map(str, reversed(answer))))


main()
