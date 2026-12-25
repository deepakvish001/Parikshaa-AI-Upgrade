import sys


def guide_pairs(n, h, queries):
    # h[1..n] are the heights, queries holds (l, r). Return one count a query.
    ends = [[] for _ in range(n + 1)]
    stack = []
    for j in range(1, n + 1):
        while stack and h[stack[-1]] < h[j]:
            ends[stack.pop()].append(j)
        if stack:
            if h[stack[-1]] == h[j]:
                ends[stack[-1]].append(j)
                stack.pop()
        stack.append(j)
    tree = [0] * (n + 1)

    answer = [0] * len(queries)
    next_left = n
    for k in sorted(range(len(queries)), key=lambda k: -queries[k][0]):
        l, r = queries[k]
        while next_left >= l:
            for j in ends[next_left]:
                while j <= n:
                    tree[j] += 1
                    j += j & -j
            next_left -= 1  # viz: add
        total = 0
        while r:
            total += tree[r]
            r &= r - 1
        answer[k] = total  # viz: ask
    return answer


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    h = [0] + data[2:2 + n]
    it = iter(data[2 + n:])
    queries = list(zip(it, it))
    print("\n".join(map(str, guide_pairs(n, h, queries))))


main()
