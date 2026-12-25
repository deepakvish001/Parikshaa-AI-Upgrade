import sys
from bisect import bisect_right


def clean_patterns(s):
    n = len(s)
    rank = [ord(c) for c in s]
    base = max(n, 128) + 1
    sa = list(range(n))
    k = 1
    while True:
        key = [rank[i] * base + (rank[i + k] + 1 if i + k < n else 0) for i in range(n)]
        sa.sort(key=key.__getitem__)
        fresh = [0] * n
        for i in range(1, n):
            fresh[sa[i]] = fresh[sa[i - 1]] + (key[sa[i]] != key[sa[i - 1]])
        rank = fresh
        if rank[sa[-1]] == n - 1:
            break
        k *= 2
    lcp = [0] * (n + 1)
    same = 0
    for i in range(n):
        r = rank[i]
        if r == 0:
            same = 0
            continue
        j = sa[r - 1]
        while i + same < n and j + same < n and s[i + same] == s[j + same]:
            same += 1
        lcp[r] = same
        if same:
            same -= 1
    tree = [None] * n + [[p] for p in sa]
    for i in range(n - 1, 0, -1):
        tree[i] = sorted(tree[2 * i] + tree[2 * i + 1])

    def longest(left, right):
        nodes = []
        a, b = left + n, right + n
        while a < b:
            if a & 1:
                nodes.append(tree[a])
                a += 1
            if b & 1:
                b -= 1
                nodes.append(tree[b])
            a >>= 1
            b >>= 1
        first = min(node[0] for node in nodes)
        last = max(node[-1] for node in nodes)
        middle = (first + last) // 2
        best = 0
        for node in nodes:
            j = bisect_right(node, middle)
            if j and node[j - 1] - first > best:
                best = node[j - 1] - first
            if j < len(node) and last - node[j] > best:
                best = last - node[j]
        return best

    total = 0
    stack = [(0, 0)]
    for i in range(1, n + 1):
        left = i - 1
        while stack[-1][0] > lcp[i]:
            depth, left = stack.pop()
            parent = max(lcp[i], stack[-1][0])
            fit = 0
            if i - left >= 3:
                first, last = min(sa[left:i]), max(sa[left:i])
                for x in sa[left:i]:
                    fit = max(fit, min(x - first, last - x))
            total += max(0, min(depth, fit) - parent)  # viz: range
        if stack[-1][0] < lcp[i]:
            stack.append((lcp[i], left))
    return total


def main():
    s = sys.stdin.read().split()[0]
    print(clean_patterns(s))


main()
