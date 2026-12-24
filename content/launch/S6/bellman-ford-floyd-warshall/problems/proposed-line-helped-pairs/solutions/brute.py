import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, q = data[:3]
    rows = [data[3 + 3 * i:6 + 3 * i] for i in range(m + q)]
    lines, proposals = rows[:m], rows[m:]

    def all_from(edges):
        table = []
        for s in range(1, n + 1):
            best = [10 ** 15] * (n + 1)
            best[s] = 0
            changed = True
            while changed:
                changed = False
                for u, v, w in edges:
                    for x, y in ((u, v), (v, u)):
                        if best[x] + w < best[y]:
                            best[y] = best[x] + w
                            changed = True
            table.append(best)
        return table

    old = all_from(lines)
    for line in proposals:
        new = all_from(lines + [line])
        print(sum(1 for x in range(n) for y in range(x + 1, n) if new[x][y + 1] < old[x][y + 1]))


main()
