import sys


def busiest_hours(t, d):
    import heapq
    taken, clock = [], 0
    for last, hours in sorted(zip(d, t)):
        heapq.heappush(taken, -hours)
        clock += hours
        if clock > last:
            clock += heapq.heappop(taken)
    return clock
    reach = 1
    orders = sorted(zip(d, t))
    for i, (last, hours) in enumerate(orders):
        room = last - hours
        if room >= 0:
            reach |= (reach & ((1 << (room + 1)) - 1)) << hours  # viz: order
    return reach.bit_length() - 1


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    print(busiest_hours(data[1:1 + 2 * n:2], data[2:2 + 2 * n:2]))


main()
