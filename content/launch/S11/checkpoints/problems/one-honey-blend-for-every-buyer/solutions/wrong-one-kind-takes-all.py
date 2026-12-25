import sys


def best_blend(n, k, s, w):
    mid = (n - 1) // 2
    cols = []
    total = 0
    need = s
    for j in range(k):
        col = sorted(row[j] for row in w)
        middle = col[mid]  # viz: median
        total += sum(abs(v - middle) for v in col)
        need -= middle
        cols.append(col)
    best = None
    for col in cols:
        moved = col[mid] + need
        if moved >= 0:
            extra = sum(abs(v - moved) for v in col) - sum(abs(v - col[mid]) for v in col)
            if best is None or extra < best:
                best = extra
    return total + best
    step = 1 if need > 0 else -1
    need = abs(need)
    rank = mid
    while need > 0:
        room = sum(abs(col[rank + step] - col[rank]) for col in cols)
        price = 2 * rank + 2 - n if step > 0 else n - 2 * rank
        used = min(room, need)
        total += used * price  # viz: move
        need -= used
        rank += step
    return total


def main():
    data = [int(v) for v in sys.stdin.read().split()]
    n, k, s = data[0], data[1], data[2]
    w = [data[3 + i * k:3 + (i + 1) * k] for i in range(n)]
    print(best_blend(n, k, s, w))


main()
