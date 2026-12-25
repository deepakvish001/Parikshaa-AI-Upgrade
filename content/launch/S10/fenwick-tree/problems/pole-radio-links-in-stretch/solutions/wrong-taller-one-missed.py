import sys


def links_inside(n, height, asks):
    # height[0..n-1] are poles 1..n. asks: list of (l, r). Return the answers.
    by_right = [[] for _ in range(n + 1)]
    for k, (l, r) in enumerate(asks):
        by_right[r].append((l, k))
    tree = [0] * (n + 1)
    answer = [0] * len(asks)
    stack = []
    total = 0
    for r in range(1, n + 1):
        h = height[r - 1]
        partners = []
        while stack and height[stack[-1] - 1] < h:
            partners.append(stack.pop())
        if stack:
            if height[stack[-1] - 1] == h:
                partners.append(stack[-1])
            if height[stack[-1] - 1] == h:
                stack.pop()
        stack.append(r)
        for i in partners:
            total += 1  # viz: link
            while i <= n:
                tree[i] += 1
                i += i & -i
        for l, k in by_right[r]:
            before = 0
            j = l - 1
            while j:
                before += tree[j]
                j &= j - 1
            answer[k] = total - before
    return answer


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    it = iter(data[2 + n:])
    print(*links_inside(n, data[2:2 + n], list(zip(it, it))))


main()
