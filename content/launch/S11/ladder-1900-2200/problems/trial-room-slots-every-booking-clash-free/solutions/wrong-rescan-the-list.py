import sys


def assign_slots(n, d, a, c):
    # Booking i pairs assistant a[i] with customer c[i]. Return a slot (1..d) for each booking.
    m = n * d
    slot = [0] * m
    ends = [(a[i] - 1) ^ (n + c[i] - 1) for i in range(m)]
    used = [0] * m
    adj = [[] for _ in range(2 * n)]
    work = [(list(range(m)), d, 1)]
    while work:
        edges, degree, low = work.pop()
        if degree == 1:
            for e in edges:
                slot[e] = low
            continue
        for v in range(2 * n):
            adj[v] = []
        for e in edges:
            used[e] = 0
            adj[a[e] - 1].append(e)
            adj[n + c[e] - 1].append(e)
        halves = ([], [])
        for start in range(2 * n):
            at, side = start, 0
            while True:
                e = -1
                for x in adj[at]:
                    if not used[x]:
                        e = x
                        break
                if e < 0:
                    break
                used[e] = 1
                halves[side].append(e)  # viz: walk
                side ^= 1
                at ^= ends[e]
        work.append((halves[0], degree // 2, low))
        work.append((halves[1], degree // 2, low + degree // 2))
    return slot


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, d = data[0], data[1]
    a = data[2::2]
    c = data[3::2]
    print(*assign_slots(n, d, a, c))


main()
