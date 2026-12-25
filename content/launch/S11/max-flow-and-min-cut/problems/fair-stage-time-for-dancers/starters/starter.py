def reach(n, res, s, t):
    level = [-1] * n
    level[s] = 0
    queue = [s]
    for u in queue:
        row = res[u]
        for v in range(n):
            if row[v] > 0 and level[v] < 0:
                level[v] = level[u] + 1
                queue.append(v)
    return level


def max_flow(n, res, s, t):
    total = 0
    while True:
        level = reach(n, res, s, t)
        if level[t] < 0:
            return total
        at = [0] * n

        def push(u, limit):
            if u == t:
                return limit
            row = res[u]
            while at[u] < n:
                v = at[u]
                if row[v] > 0 and level[v] == level[u] + 1:
                    got = push(v, min(limit, row[v]))
                    if got:
                        row[v] -= got
                        res[v][u] += got
                        return got
                at[u] += 1
            return 0

        while True:
            got = push(s, 10**9)
            if not got:
                break
            total += got


def fair_shares(k, m, minutes, can):
    # Return a list of k pairs (p, q), the share of each dancer in lowest terms.
    # TODO: your code here
    return [(0, 1)] * k


def main():
    # read the input, solve, print
    pass


import math
main()
