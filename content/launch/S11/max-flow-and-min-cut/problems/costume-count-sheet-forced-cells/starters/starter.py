def max_flow(n, res, s, t):
    total = 0
    while True:
        level = [-1] * n
        level[s] = 0
        queue = [s]
        for u in queue:
            row = res[u]
            for v in range(n):
                if row[v] > 0 and level[v] < 0:
                    level[v] = level[u] + 1
                    queue.append(v)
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


def fixed_cells(r, c, row_need, col_need, cap):
    # Return r lists of c numbers (-1 where fillings differ), or [] if there is no filling.
    # TODO: your code here
    return []


def main():
    # read the input, solve, print
    pass


main()
