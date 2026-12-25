import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    colour = data[1:n + 1]
    near = [[] for _ in range(n)]
    for k in range(n - 1):
        u, v = data[n + 1 + 2 * k] - 1, data[n + 2 + 2 * k] - 1
        near[u].append(v)
        near[v].append(u)

    def shape(v, parent):
        return "(" + str(colour[v]) + "".join(sorted(shape(w, v) for w in near[v] if w != parent)) + ")"

    seen = collections.Counter(shape(v, -1) for v in range(n))
    print(len(seen), sum(1 for x in seen.values() if x == 1))


import collections
sys.setrecursionlimit(10000)
main()
