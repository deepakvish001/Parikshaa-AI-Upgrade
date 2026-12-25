import sys


def shade_counts(n, a, queries):
    # a[1..n] are the colour sets, queries holds (l, r). Return one count a query.
    asked = [[] for _ in range(n + 1)]
    for k, (l, r) in enumerate(queries):
        asked[r].append((l, k))
    best = [0] * (1 << 20)
    tree = [0] * (n + 1)
    shades = 0
    ending = []
    answer = [0] * len(queries)
    for r in range(1, n + 1):
        value = a[r]
        grown = [(value, r)]
        for shade, start in ending:
            shade |= value
            if shade != grown[-1][0]:
                grown.append((shade, start))
            else:
                grown[-1] = (shade, start)
        ending = grown
        for shade, start in ending:
            old = best[shade]
            if start > old:
                best[shade] = start
                if old:
                    while old <= n:
                        tree[old] -= 1
                        old += old & -old
                else:
                    shades += 1
                while start <= n:
                    tree[start] += 1
                    start += start & -start
        for l, k in asked[r]:  # viz: end
            total = shades
            i = l - 1
            while i:
                total -= tree[i]
                i &= i - 1
            answer[k] = total  # viz: ask
    return answer


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    a = [0] + data[2:2 + n]
    it = iter(data[2 + n:])
    queries = list(zip(it, it))
    print("\n".join(map(str, shade_counts(n, a, queries))))


main()
