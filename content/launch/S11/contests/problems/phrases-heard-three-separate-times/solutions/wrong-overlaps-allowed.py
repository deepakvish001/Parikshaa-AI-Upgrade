import sys


def count_phrases(s):
    # Return the number of different substrings that have three copies with no shared letter.
    n = len(s)
    rank = [ord(c) for c in s]
    sa = list(range(n))
    step = 1
    base = max(n, 128) + 2
    while True:
        key = [r * base for r in rank]
        for i in range(n - step):
            key[i] += rank[i + step] + 1
        sa.sort(key=key.__getitem__)
        fresh = [0] * n
        for a, b in zip(sa, sa[1:]):
            fresh[b] = fresh[a] + (key[a] != key[b])
        rank = fresh
        if rank[sa[-1]] == n - 1:
            break
        step *= 2
    lcp = [0] * (n + 1)
    h = 0
    for i in range(n):
        if rank[i] == 0:
            h = 0
            continue
        j = sa[rank[i] - 1]
        while i + h < n and j + h < n and s[i + h] == s[j + h]:
            h += 1
        lcp[rank[i]] = h
        h = max(h - 1, 0)

    def join(a, b):
        if len(a) < len(b):
            a, b = b, a
        for x in b:
            insort(a, x)
        return a

    total = 0
    stack = [(0, [])]
    for i in range(1, n + 1):
        h = lcp[i]
        cur = [sa[i - 1]]
        while stack[-1][0] > h:
            depth, pos = stack.pop()
            pos = join(pos, cur)
            above = max(h, stack[-1][0])
            low, high = above, depth if len(pos) >= 3 else above
            low = high
            while low < high:
                mid = (low + high + 1) // 2
                second = bisect_left(pos, pos[0] + mid)
                if second < len(pos) and pos[second] + mid <= pos[-1]:
                    low = mid
                else:
                    high = mid - 1
            total += low - above  # viz: group
            cur = pos
        if stack[-1][0] == h:
            stack[-1] = (h, join(stack[-1][1], cur))
        else:
            stack.append((h, cur))
    return total


def main():
    s = sys.stdin.readline().strip()
    print(count_phrases(s))


from bisect import bisect_left, insort

main()
