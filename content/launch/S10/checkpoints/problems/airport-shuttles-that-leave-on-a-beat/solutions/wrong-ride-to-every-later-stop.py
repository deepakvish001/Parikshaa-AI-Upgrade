import sys


def earliest_arrival(n, period, routes, rides):
    # route j: period[j], stops routes[j], driving times rides[j]. Return the minute or -1.
    spots = [[] for _ in range(n + 1)]
    seat_stop, seat_leg, seat_offset, seat_period = [], [], [], []
    for p, stops, times in zip(period, routes, rides):
        offset = 0
        for i, stop in enumerate(stops):
            leg = times[i] if i < len(times) else 0
            if leg:
                spots[stop].append(len(seat_stop))
            seat_stop.append(stop)
            seat_leg.append(leg)
            seat_offset.append(offset)
            seat_period.append(p)
            offset += leg
    dist = [-1] * (n + 1 + len(seat_stop))
    heap = []

    def reach(node, when):
        if dist[node] < 0 or when < dist[node]:
            dist[node] = when
            heapq.heappush(heap, (when, node))

    reach(1, 0)
    while heap:
        now, node = heapq.heappop(heap)
        if now != dist[node]:
            continue
        if node == n:
            return now
        seen = now  # viz: pop
        if node <= n:
            for s in spots[node]:
                p, o = seat_period[s], seat_offset[s]
                leaves = o + (max(0, now - o) + p - 1) // p * p
                t, x = leaves, s
                while seat_leg[x]:
                    t += seat_leg[x]
                    x += 1
                    reach(seat_stop[x], t)
        else:
            s = node - n - 1
            reach(seat_stop[s], now)
            if seat_leg[s]:
                reach(node + 1, now + seat_leg[s])
    return -1


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, r = data[0], data[1]
    period, routes, rides, at = [], [], [], 2
    for _ in range(r):
        p, k = data[at], data[at + 1]
        at += 2
        period.append(p)
        routes.append(data[at:at + k])
        at += k
        rides.append(data[at:at + k - 1])
        at += k - 1
    print(earliest_arrival(n, period, routes, rides))


import heapq

main()
