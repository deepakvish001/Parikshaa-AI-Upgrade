import sys


def calm_windows(n, v, queries):
    # v[1..n] are the vibrations, queries holds (l, r, x). Return one answer a query.
    parent = list(range(n + 1))
    first = [0] * (n + 1)
    last = [0] * (n + 1)
    calm = [False] * (n + 2)
    tree = [0] * (n + 1)

    def find(i):
        while parent[i] != i:
            parent[i] = parent[parent[i]]
            i = parent[i]
        return i

    def add(i, delta):
        while i <= n:
            tree[i] += delta
            i += i & -i

    def upto(i):
        s = 0
        while i:
            s += tree[i]
            i &= i - 1
        return s

    order = sorted(range(1, n + 1), key=v.__getitem__)
    answer = [0] * len(queries)
    done = 0
    for k in sorted(range(len(queries)), key=lambda k: queries[k][2]):
        l, r, x = queries[k]
        while done < n and v[order[done]] <= x:
            i = order[done]
            done += 1
            calm[i] = True
            lo = hi = i
            for j in (i - 1, i + 1):
                if calm[j]:
                    root = find(j)
                    a, b = first[root], last[root]
                    add(a, -((b - a + 1) * (b - a + 2) // 2))
                    parent[root] = i
                    lo, hi = min(lo, a), max(hi, b)
            first[i], last[i] = lo, hi
            add(lo, (hi - lo + 1) * (hi - lo + 2) // 2)  # viz: join
        total = 0
        left, right = l, r
        if calm[l]:
            end = min(last[find(l)], r)
            start = first[find(l)]
            total += (end - start + 1) * (end - start + 2) // 2
            left = end + 1
        if left <= r and calm[r]:
            start = first[find(r)]
            total += (r - start + 1) * (r - start + 2) // 2
            right = start - 1
        if left <= right:
            total += upto(right) - upto(left - 1)
        answer[k] = total  # viz: ask
    return answer


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    v = [0] + data[2:2 + n]
    it = iter(data[2 + n:])
    queries = list(zip(it, it, it))
    print("\n".join(map(str, calm_windows(n, v, queries))))


main()
