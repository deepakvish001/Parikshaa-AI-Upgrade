import sys


def count_runs(n, edges):
    # edges is a list of (u, v), 1-based. Return the number of good runs.
    m = len(edges)
    up = list(range(n + 1))
    side = [0] * (n + 1)
    size = [1] * (n + 1)
    trail = []
    state = [n, 0]

    def add(i):
        u, v = edges[i]
        p = 0
        while up[u] != u:
            p ^= side[u]
            u = up[u]
        while up[v] != v:
            p ^= side[v]
            v = up[v]
        if u == v:
            if not p:
                state[1] += 1
                trail.append((0, 0))
            return
        if size[u] < size[v]:
            u, v = v, u
        up[v] = u
        side[v] = p ^ 1
        size[u] += size[v]
        state[0] -= 1
        trail.append((v, u))

    def undo(mark):
        while len(trail) > mark:
            v, u = trail.pop()
            if v:
                up[v] = v
                side[v] = 0
                size[u] -= size[v]
                state[0] += 1
            else:
                state[1] -= 1

    def first_ends(want_odd):
        found = [m] * m

        def solve(a, b, lo, hi):
            if a > b:
                return
            # cables b+1 .. lo-1 are installed here
            mid = (a + b) // 2
            start = len(trail)
            for i in range(mid, min(b + 1, lo)):
                add(i)
            end = max(lo, mid)
            while end < m:
                add(end)
                if (state[1] > 0) if want_odd else (state[0] == 1):
                    break
                end += 1
            found[mid] = end  # viz: found
            undo(start)
            for i in range(mid, min(b + 1, lo)):
                add(i)
            solve(a, mid - 1, lo, end)
            undo(start)
            for i in range(max(lo, b + 1), end):
                add(i)
            solve(mid + 1, b, end, hi)
            undo(start)

        solve(0, m - 1, 0, m)
        return found

    joined = first_ends(False)
    broken = first_ends(True)
    return sum(max(0, broken[l] - joined[l]) for l in range(m))


def main():
    sys.setrecursionlimit(10000)
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    edges = [(int(data[2 + 2 * i]), int(data[3 + 2 * i])) for i in range(m)]
    print(count_runs(n, edges))


main()
