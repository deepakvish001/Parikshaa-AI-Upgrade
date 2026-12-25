import sys


def press_order(n, s, rate, client, minutes):
    # rate[1..n]; file j belongs to client[j] and takes minutes[j]. Return (total, order).
    need = [0] * (n + 1)
    for c, t in zip(client, minutes):
        need[c] += t  # viz: file
    order = sorted(range(1, n + 1), key=lambda c: (need[c] / rate[c], c))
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
