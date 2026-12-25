import sys


def once_only(ids, queries):
    n = len(ids)
    tree = [0] * (n + 1)

    def add(i, v):
        while i <= n:
            tree[i] += v
            i += i & -i

    def upto(i):
        s = 0
        while i:
            s += tree[i]
            i &= i - 1
        return s

    by_right = sorted(range(len(queries)), key=lambda j: queries[j][1])
    answers = [0] * len(queries)
    last, before = {}, {}
    nxt = 0
    for r in range(1, n + 1):
        x = ids[r - 1]
        p1, p2 = last.get(x, 0), before.get(x, 0)
        if p1:
            add(p1, -2)
        if p2:
            add(p2, 1)
        add(r, 1)  # viz: entry
        last[x], before[x] = r, p1
        while nxt < len(queries) and queries[by_right[nxt]][1] == r:
            j = by_right[nxt]
            answers[j] = upto(r) - upto(queries[j][0] - 1)  # viz: answer
            nxt += 1
    return answers


def main():
    d = list(map(int, sys.stdin.read().split()))
    n, q = d[:2]
    queries = [(d[n + 2 + 2 * i], d[n + 3 + 2 * i]) for i in range(q)]
    print("\n".join(map(str, once_only(d[2:n + 2], queries))))


main()
