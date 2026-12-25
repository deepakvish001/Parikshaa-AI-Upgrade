import sys


def risen_accounts(n, account, balance, queries):
    # account[i], balance[i] for i = 1..n; queries is a list of (l, r). Return one count for each.
    prev = [0] * (n + 1)
    last = [0] * (n + 1)
    stack = [[] for _ in range(n + 1)]
    opens_at = [[] for _ in range(n + 1)]
    for i in range(1, n + 1):
        a = account[i]
        prev[i] = last[a]
        last[a] = i
        st = stack[a]
        while st and balance[st[-1]] < balance[i]:
            opens_at[i].append(st.pop())
        st.append(i)
    asked = [[] for _ in range(n + 1)]
    for k, (l, r) in enumerate(queries):
        asked[r].append((l, k))
    tree = [0] * (n + 2)

    def add(p, v):
        while p <= n:
            tree[p] += v
            p += p & -p

    answer = [0] * len(queries)
    for r in range(1, n + 1):
        for i in opens_at[r]:
            add(prev[i] + 1, 1)  # viz: open
            add(i + 1, -1)
        for l, k in asked[r]:
            p, total = l, 0
            while p > 0:
                total += tree[p]
                p &= p - 1
            answer[k] = total  # viz: ask
    return answer


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    account = [0] + data[2:2 + 2 * n:2]
    balance = [0] + data[3:2 + 2 * n:2]
    at = 2 + 2 * n
    queries = [(data[at + 2 * k], data[at + 2 * k + 1]) for k in range(q)]
    print("\n".join(map(str, risen_accounts(n, account, balance, queries))))


main()
