import sys


def xth_order(n, x):
    top = 20
    ways = [[1]]
    for m in range(1, top + 1):
        row = [m * ways[m - 1][0]]
        for f in range(1, m + 1):
            row.append(row[f - 1] - ways[m - 1][f - 1])
        ways.append(row)
    if n <= top and ways[n][n] < x:
        return []
    used = [False] * (n + 3)
    order = []
    low = 1
    for hook in range(1, n + 1):
        left = n - hook
        while used[low]:
            low += 1
        if left > top:
            bell = low
            if bell == hook:
                bell += 1
                while used[bell]:
                    bell += 1
        else:
            free = [b for b in range(low, n + 1) if not used[b]]
            later = sum(1 for b in free if b > hook)
            for bell in free:
                if bell == hook:
                    continue
                block = ways[left][later - (bell > hook)]
                if x <= block:
                    break
                x -= block  # viz: skip
        used[bell] = True
        order.append(bell)  # viz: put
    return order


def main():
    n, x = map(int, sys.stdin.read().split())
    order = xth_order(n, x)
    if order:
        print(*order)
    else:
        print(-1)


main()
