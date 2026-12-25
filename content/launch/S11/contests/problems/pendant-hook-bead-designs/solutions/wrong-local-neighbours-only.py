import sys


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n = data[0]
    colour = data[1:n + 1]
    near = [[] for _ in range(n)]
    for u, v in zip(data[n + 1::2], data[n + 2::2]):
        near[u - 1].append(v - 1)
        near[v - 1].append(u - 1)
    seen = {}
    for v in range(n):
        key = (colour[v], tuple(sorted((colour[w], len(near[w])) for w in near[v])))
        seen[key] = seen.get(key, 0) + 1
    print(len(seen), sum(1 for x in seen.values() if x == 1))


main()
