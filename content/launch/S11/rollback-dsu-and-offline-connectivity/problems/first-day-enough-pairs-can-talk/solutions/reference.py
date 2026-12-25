import sys


def first_days(n, P, tubes):
    # tubes[i] is fitted on day i+1. Return the answer for every start day.
    m = len(tubes)
    parent = list(range(n + 1))
    size = [1] * (n + 1)
    history = []
    pairs = 0
    answer = [-1] * m

    def join(a, b, goal):
        # joins the tubes of days a..b, stopping at the day that reaches goal pairs
        nonlocal pairs
        total, up, held, keep = pairs, parent, size, history.append
        for day, (u, v) in enumerate(tubes[a - 1:b] if a <= b else (), a):
            while up[u] != u:
                u = up[u]
            while up[v] != v:
                v = up[v]
            if u != v:
                if held[u] < held[v]:
                    u, v = v, u
                total += held[u] * held[v]
                up[v] = u
                held[u] += held[v]
                keep(v)
            if total >= goal:
                pairs = total
                return day
        pairs = total
        return m + 1

    def undo(mark):
        nonlocal pairs
        while len(history) > mark:
            child = history.pop()
            root = parent[child]
            size[root] -= size[child]
            pairs -= size[root] * size[child]
            parent[child] = child

    def solve(low, high, first, last):
        # the tubes strictly between day high and day first are already joined
        if low > high:
            return
        mid = (low + high) // 2
        base = len(history)
        never = n * n
        join(mid, min(high, first - 1), never)
        mark = len(history)
        found = join(max(first, mid), min(last, m), P)
        answer[mid - 1] = found if found <= m else -1  # viz: start
        undo(mark)
        solve(low, mid - 1, first, found)
        undo(base)
        join(max(first, high + 1), found - 1, never)
        solve(mid + 1, high, found, last)
        undo(base)

    solve(1, m, 1, m + 1)
    return answer


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, P = data[:3]
    tubes = [(data[3 + 2 * i], data[4 + 2 * i]) for i in range(m)]
    print(*first_days(n, P, tubes))


main()
