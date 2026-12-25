import sys


def press_order(n, s, rate, client, minutes):
    # rate[1..n]; file j belongs to client[j] and takes minutes[j]. Return (total, order).
    need = [s] * (n + 1)
    for c, t in zip(client, minutes):
        need[c] += t  # viz: file
    order = []
    waiting = list(range(1, n + 1))
    while waiting:
        pick = 0
        for i in range(1, len(waiting)):
            if need[waiting[i]] * rate[waiting[pick]] < need[waiting[pick]] * rate[waiting[i]]:
                pick = i
        order.append(waiting.pop(pick))
    clock = total = 0
    for c in order:
        clock += need[c]
        total += rate[c] * clock  # viz: pay
    return total, order


def main():
    d = list(map(int, sys.stdin.read().split()))
    n, m, s = d[:3]
    rate = [0] + d[3:3 + n]
    total, order = press_order(n, s, rate, d[3 + n::2], d[4 + n::2])
    print(total)
    print(*order)


main()
