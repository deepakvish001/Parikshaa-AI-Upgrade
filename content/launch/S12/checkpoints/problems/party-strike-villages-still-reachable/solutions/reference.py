import sys


def open_pairs(n, k, roads):
    # roads is a list of (u, v, g). Return the k counts.
    by_party = [[] for _ in range(k + 1)]
    for u, v, g in roads:
        by_party[g].append((u, v))
    parent = list(range(n + 1))
    size = [1] * (n + 1)
    merged = []
    answer = [0] * (k + 1)
    pairs = 0

    def solve(lo, hi):
        nonlocal pairs
        if lo == hi:
            answer[lo] = pairs  # viz: answer
            return
        mid = (lo + hi) // 2
        for first, last, left, right in ((mid + 1, hi, lo, mid), (lo, mid, mid + 1, hi)):
            mark = len(merged)
            for g in range(first, last + 1):
                for u, v in by_party[g]:
                    while parent[u] != u:
                        u = parent[u]
                    while parent[v] != v:
                        v = parent[v]
                    if u != v:
                        if size[u] < size[v]:
                            u, v = v, u
                        pairs += size[u] * size[v]
                        parent[v] = u
                        size[u] += size[v]
                        merged.append(v)  # viz: join
            solve(left, right)
            while len(merged) > mark:
                v = merged.pop()
                u = parent[v]
                size[u] -= size[v]
                pairs -= size[u] * size[v]
                parent[v] = v

    solve(1, k)
    return answer[1:]


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, k = data[:3]
    roads = list(zip(data[3::3], data[4::3], data[5::3]))
    print("\n".join(map(str, open_pairs(n, k, roads))))


main()
