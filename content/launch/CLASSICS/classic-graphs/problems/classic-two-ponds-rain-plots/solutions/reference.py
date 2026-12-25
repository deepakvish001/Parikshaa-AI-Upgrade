import sys


def both_ponds(n, m, h):
    # h[r*m + c] is the height of the plot in row r, column c. Return the count.
    def uphill(starts):
        seen = [0] * (n * m)
        todo = []
        for cell in starts:
            if not seen[cell]:
                seen[cell] = 1
                todo.append(cell)
        for cell in todo:
            r, c = divmod(cell, m)
            for nxt, inside in ((cell - m, r > 0), (cell + m, r < n - 1), (cell - 1, c > 0), (cell + 1, c < m - 1)):
                if inside and not seen[nxt] and h[nxt] >= h[cell]:
                    seen[nxt] = 1  # viz: climb
                    todo.append(nxt)
        return seen

    old = uphill(list(range(m)) + [r * m for r in range(n)])
    new = uphill([(n - 1) * m + c for c in range(m)] + [r * m + m - 1 for r in range(n)])
    return sum(a & b for a, b in zip(old, new))


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    print(both_ponds(n, m, data[2:]))


main()
