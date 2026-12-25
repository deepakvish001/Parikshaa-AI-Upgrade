import sys


def local_toppers(d, votes, queries):
    # queries holds pairs (l, r), 1-based. Return the number of local toppers of each.
    n = len(votes)
    low = [0] * (n + 1)
    high = [n + 1] * (n + 1)
    stack = []
    for i in range(1, n + 1):
        v = votes[i - 1]
        while stack and votes[stack[-1] - 1] < v:
            stack.pop()
        if stack and i - stack[-1] <= d:
            low[i] = stack[-1]
        stack.append(i)
    stack = []
    for i in range(n, 0, -1):
        v = votes[i - 1]
        while stack and votes[stack[-1] - 1] < v:
            stack.pop()
        if stack and stack[-1] - i <= d:
            high[i] = stack[-1]
        stack.append(i)

    events = [[] for _ in range(n + 2)]
    for i in range(1, n + 1):
        events[low[i] + 1].append((i, high[i], 1))  # viz: box
        events[i + 1].append((i, high[i], -1))
    asked = [[] for _ in range(n + 1)]
    for k, (l, r) in enumerate(queries):
        asked[l].append((r, k))

    tree = [0] * (n + 2)

    def add(at, amount):
        while at <= n:
            tree[at] += amount
            at += at & -at

    answer = [0] * len(queries)
    for k, (a, b) in enumerate(queries):
        answer[k] = sum(1 for x in range(a, b + 1) if low[x] < a and high[x] > b)
    return answer
    for l in range(1, n + 1):
        for start, stop, sign in events[l]:
            add(start, sign)
            add(stop, -sign)
        for r, k in asked[l]:
            total, at = 0, r
            while at:
                total += tree[at]
                at &= at - 1
            answer[k] = total  # viz: ask
    return answer


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, q, d = data[:3]
    votes = data[3:3 + n]
    queries = [(data[3 + n + 2 * i], data[4 + n + 2 * i]) for i in range(q)]
    print(*local_toppers(d, votes, queries), sep="\n")


main()
