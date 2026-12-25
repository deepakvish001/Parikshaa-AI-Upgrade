import sys


def min_payment(n, E, e, a, b, d, c):
    heap = []
    time = cost = early = 0
    for i in sorted(range(n), key=lambda i: d[i]):
        heap = []
        time += a[i]  # viz: order
        if a[i] > b[i]:
            heappush(heap, (c[i], a[i] - b[i]))
        while time > d[i]:
            if early < E and (not heap or (early + 1) * e < heap[0][0]):
                count = min(E - early, time - d[i])
                if heap:
                    count = min(count, heap[0][0] // e - early)
                cost += e * count * (2 * early + count + 1) // 2
                early += count
                time -= count
                continue
            if not heap:
                return -1
            price, room = heappop(heap)
            take = min(room, time - d[i])
            time -= take
            cost += take * price
            if take < room:
                heappush(heap, (price, room - take))
    return cost


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, E, e = data[:3]
    print(min_payment(n, E, e, data[3::4], data[4::4], data[5::4], data[6::4]))


from heapq import heappush, heappop
main()
