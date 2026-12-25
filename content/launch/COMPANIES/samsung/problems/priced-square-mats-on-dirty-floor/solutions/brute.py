import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    price = [int(x) for x in data[1:4]]
    g = data[4:]
    used = set()

    def go():
        target = None
        for r in range(n):
            for c in range(n):
                if g[r][c] == "x" and (r, c) not in used:
                    target = (r, c)
                    break
            if target:
                break
        if target is None:
            return 0
        best = float("inf")
        for k in (1, 2, 3):
            if not price[k - 1]:
                continue
            for a in range(target[0] - k + 1, target[0] + 1):
                for b in range(target[1] - k + 1, target[1] + 1):
                    if a < 0 or b < 0 or a + k > n or b + k > n:
                        continue
                    cells = [(i, j) for i in range(a, a + k) for j in range(b, b + k)]
                    if any(g[i][j] == "#" or (i, j) in used for i, j in cells):
                        continue
                    used.update(cells)
                    best = min(best, price[k - 1] + go())
                    used.difference_update(cells)
        return best

    result = go()
    print(-1 if result == float("inf") else result)


main()
