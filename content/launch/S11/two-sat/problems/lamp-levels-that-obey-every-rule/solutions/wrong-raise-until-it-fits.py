import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k, m = data[0], data[1], data[2]
    rules = [data[3 + 5 * i:8 + 5 * i] for i in range(m)]
    level = [1] * n
    changed = True
    while changed:
        changed = False
        for t, a, b, x, y in rules:
            a -= 1
            b -= 1
            if t == 2 and level[a] + level[b] < x:
                low = a if level[a] <= level[b] else b
                if level[low] >= k:
                    low = a + b - low
                if level[low] < k:
                    level[low] += 1
                    changed = True
            if t == 3 and level[a] - level[b] > x and level[b] < k:
                level[b] = min(k, level[a] - x)
                changed = True
            if t == 4 and level[a] < x and level[b] > y:
                level[a] = x
                changed = True
    for t, a, b, x, y in rules:
        p, q = level[a - 1], level[b - 1]
        if not (p + q <= x if t == 1 else p + q >= x if t == 2 else p - q <= x if t == 3 else p >= x or q <= y):
            print("NO")
            return
    print(*level)


main()
