import sys


def kth_chain(n, k, a, b):
    # player b[j] may follow a[j]. Return the k-th chain from 1 to n as a list, or [] if there is none.
    out = [[] for _ in range(n + 1)]
    for u, v in zip(a, b):
        out[u].append(v)
    ways = [0] * (n + 1)
    ways[n] = 1
    for u in range(n - 1, 0, -1):
        total = 0
        for v in out[u]:
            total += ways[v]
        ways[u] = min(total, k)
    if ways[1] < k:
        return []
    chain = [1]
    while chain[-1] != n:
        for v in sorted(out[chain[-1]]):
            if k < ways[v] or (k == ways[v] and v == max(out[chain[-1]])):
                chain.append(v)
                break
            k -= ways[v]
    return chain


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, k = data[0], data[1], data[2]
    end = 3 + 2 * m
    chain = kth_chain(n, k, data[3:end:2], data[4:end:2])
    print(*(chain or [-1]))


main()
