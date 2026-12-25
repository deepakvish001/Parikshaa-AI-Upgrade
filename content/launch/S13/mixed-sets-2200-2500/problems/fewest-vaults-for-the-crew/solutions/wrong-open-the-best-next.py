import sys
from operator import add, sub


def fewest_vaults(n, K, G, c, h, reads):
    # reads[i] is a string of K characters. Return (vaults, ways), or None if it is impossible.
    full = 1 << K
    masks = [int(text[::-1], 2) for text in reads]
    use = [0] * full  # use[X]: hands that find work if only the vaults of X count and never run empty
    for j in range(1, 4):
        # met[t][A]: explorers with at least j hands and t matches so far; they need j matches
        met = [[0] * full for _ in range(j)]
        crew = 0
        for mask, hands in zip(masks, h):
            if hands >= j:
                met[0][mask] += 1
                crew += 1
        for _ in range(K):
            # the lowest bit changes from "can read the vault" to "the vault is in X" and moves to the top
            low = [m[::2] for m in met]
            high = [m[1::2] for m in met]
            for t in range(j):
                inside = list(map(add, low[t], high[t - 1])) if t else low[0]
                met[t] = list(map(add, low[t], high[t])) + inside
        for m in met:
            use = list(map(sub, use, m))
        use = [x + crew for x in use]
    stock = [0]
    for x in c:
        stock += [s + x for s in stock]
    best = list(map(sub, use, stock))
    for _ in range(K):
        low = best[::2]
        best = low + list(map(min, low, best[1::2]))
    U = size = 0
    while best[U] + stock[U] < G:
        rest = [U | 1 << b for b in range(K) if not U >> b & 1]
        if not rest:
            return None
        U = max(rest, key=lambda V: best[V] + stock[V])
        size += 1
    same = sum(1 for V in range(full) if bin(V).count("1") == size and best[V] + stock[V] >= G)
    return size, same
    ways = [0] * (K + 1)
    for U in range(full):
        total = best[U] + stock[U]
        if total >= G:  # viz: opened
            ways[bin(U).count("1")] += 1
    for size in range(K + 1):
        if ways[size]:
            return size, ways[size]
    return None


def main():
    data = sys.stdin.read().split()
    n, K, G = int(data[0]), int(data[1]), int(data[2])
    c = [int(t) for t in data[3 : 3 + K]]
    h = [int(t) for t in data[3 + K :: 2]]
    answer = fewest_vaults(n, K, G, c, h, data[4 + K :: 2])
    print(*answer if answer else (-1,))


main()
