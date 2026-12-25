import sys


def cut_off(n, u, v, cut):
    # cut holds 1-based cable numbers. Return the cut off count after each cut.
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

    gone = set(cut)
    for i in range(len(u)):
        if i + 1 not in gone:
            join(u[i], v[i])
    answer = [0] * len(cut)
    for k in range(len(cut) - 1, -1, -1):
        answer[k] = n - size[root(1)]  # viz: back
        c = cut[k] - 1
        join(u[c], v[c])
    return answer


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, m = data[0], data[1]
    u = data[3:3 + 2 * m:2]
    v = data[4:3 + 2 * m:2]
    print("\n".join(map(str, cut_off(n, u, v, data[3 + 2 * m:]))))


main()
