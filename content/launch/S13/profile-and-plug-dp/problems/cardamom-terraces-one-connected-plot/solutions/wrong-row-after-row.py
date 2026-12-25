import sys


def plot_count(n, m, p, pattern):
    # Return the number of plots modulo 10^9 + 7.
    mod = 10 ** 9 + 7
    start, done = (0,) * m, "done"

    def step(state, mask):
        # the state after a row with the chosen cells in mask, or None
        if state == done:
            return done if mask == 0 else None
        if mask == 0:
            if state == start:
                return start
            return done if max(state) == 1 else None
        old = list(state)
        new = [10 + j if mask >> j & 1 else 0 for j in range(m)]
        for j in range(m):
            for other in (old[j], new[j - 1] if j else 0):
                if new[j] and other and other != new[j]:
                    a, b = new[j], other
                    old = [a if x == b else x for x in old]
                    new = [a if x == b else x for x in new]
        if any(x and x not in new for x in old):
            return None
        name = {0: 0}
        return tuple(name.setdefault(x, len(name)) for x in new)

    place = {start: 0, done: 1}
    order = [start, done]
    to = []
    for state in order:
        row = []
        for mask in range(1 << m):
            after = step(state, mask)
            if after is not None and after not in place:
                place[after] = len(order)
                order.append(after)
            row.append(-1 if after is None else place[after])
        to.append(row)
    size = len(order)

    def times(a, b):
        columns = list(zip(*b))
        return [[sum(map(int.__mul__, row, column)) % mod for column in columns] for row in a]

    def move(vector, matrix):
        return [sum(map(int.__mul__, vector, column)) % mod for column in zip(*matrix)]

    rows = []
    for text in pattern:
        free = sum(1 << j for j in range(m) if text[j] == ".")
        matrix = [[0] * size for _ in range(size)]
        for s in range(size):
            for mask in range(1 << m):
                if mask & ~free == 0 and to[s][mask] >= 0:
                    matrix[s][to[s][mask]] += 1
        rows.append(matrix)  # viz: row
    copy = rows[0]
    for matrix in rows[1:]:
        copy = times(copy, matrix)
    ways = [1] + [0] * (size - 1)
    for i in range(n - n % p):
        ways = move(ways, rows[i % p])
    copies = 0
    while copies:
        if copies & 1:
            ways = move(ways, copy)
        copies >>= 1  # viz: bit
        if copies:
            copy = times(copy, copy)
    for matrix in rows[:n % p]:
        ways = move(ways, matrix)
    return sum(w for w, s in zip(ways, order) if s == done or max(s) == 1) % mod


def main():
    data = sys.stdin.read().split()
    n, m, p = int(data[0]), int(data[1]), int(data[2])
    print(plot_count(n, m, p, data[3:3 + p]))


main()
