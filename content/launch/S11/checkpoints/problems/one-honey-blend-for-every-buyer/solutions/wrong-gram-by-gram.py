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
    now = [col[mid] for col in cols]
    while need != 0:
        one = 1 if need > 0 else -1
        cost, j = min((sum(abs(v - now[j] - one) - abs(v - now[j]) for v in cols[j]), j) for j in range(k) if now[j] + one >= 0)
        now[j] += one
        total += cost
        need -= one
    return total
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
