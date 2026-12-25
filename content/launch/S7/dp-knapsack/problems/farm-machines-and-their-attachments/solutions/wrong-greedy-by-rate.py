import sys


def best_gain(n, m, B, mcost, mgain, owner, acost, again):
    goods = [(mgain[j] / mcost[j], mcost[j], mgain[j], j, True) for j in range(n)]
    goods += [(again[k] / acost[k], acost[k], again[k], owner[k] - 1, False) for k in range(m)]
    goods.sort(key=lambda g: -g[0])
    bought = [False] * n
    left, total = B, 0
    for _, cost, gain, j, is_machine in goods:
        if is_machine:
            if not bought[j] and cost <= left:
                bought[j] = True
                left -= cost
                total += gain
        else:
            need = cost if bought[j] else cost + mcost[j]
            if need <= left:
                left -= need
                total += gain if bought[j] else gain + mgain[j]
                bought[j] = True
    return total


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, B = data[0], data[1], data[2]
    mid = 3 + 2 * n
    print(best_gain(n, m, B, data[3:mid:2], data[4:mid:2], data[mid::3], data[mid + 1::3], data[mid + 2::3]))


main()
