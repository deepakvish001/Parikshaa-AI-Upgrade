import sys


def best_donations(boxes):
    # boxes[i][j] is the money at the crossing in row i, column j. Return the best total.
    n, m = len(boxes), len(boxes[0])
    low = -10 ** 12
    best = {(0, 0): boxes[0][0]}
    for step in range(1, n + m - 2):
        rows = range(max(0, step - m + 1), min(n - 1, step) + 1)
        new = {}
        for a in rows:
            for b in rows:
                if a >= b:
                    continue
                if step == 1:
                    top = best[(0, 0)]
                else:
                    top = max(best.get((a, b), low), best.get((a - 1, b), low),
                              best.get((a, b - 1), low), best.get((a - 1, b - 1), low))
                new[(a, b)] = top + boxes[a][step - a] + boxes[b][step - b]  # viz: pair
        best = new
    last = max(best.values()) if best else low
    return last + boxes[n - 1][m - 1]


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    boxes = [data[2 + i * m: 2 + (i + 1) * m] for i in range(n)]
    print(best_donations(boxes))


main()
