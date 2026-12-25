import sys


def cheapest_trips(n, a, b, roads):
    # a and b are 1-based, roads is a list of (u, v, c). Return a list of trips (x, y, w).
    adj = [[] for _ in range(n + 1)]
    for u, v, c in roads:
        adj[u].append((v, c))
        adj[v].append((u, c))
    extra = [a[i] - b[i] for i in range(n + 1)]
    out = [[] for _ in range(n + 1)]
    waits = [0] * (n + 1)

    def send(x, y, w):
        if w < 0:
            x, y, w = y, x, -w
        if w:
            out[x].append((y, w))
            waits[y] += 1

    left = [len(x) for x in adj]
    leaves = [v for v in range(1, n + 1) if left[v] == 1]
    for v in leaves:
        left[v] = 0
        for u, _ in adj[v]:
            if left[u]:
                send(v, u, extra[v])
                extra[u] += extra[v]  # viz: peel
                left[u] -= 1
                if left[u] == 1:
                    leaves.append(u)
    # walk around the ring: flow over each road if the last road carries nothing
    start = next(v for v in range(1, n + 1) if left[v])
    ring, flow, saved = [], [], {}
    v, before, total = start, 0, 0
    while True:
        u, c = next(e for e in adj[v] if left[e[0]] and e[0] != before)
        total += extra[v]
        ring.append(v)
        flow.append(total)
        saved[total] = saved.get(total, 0) + c  # viz: ring
        before, v = v, u
        if v == start:
            break
    fees = []
    for i, x in enumerate(ring):
        y = ring[(i + 1) % len(ring)]
        fees.append(next(c for u, c in adj[x] if u == y))
    shift, least = 0, None
    for s in saved:
        cost = sum(c for f, c in zip(flow, fees) if f != s)
        if least is None or cost < least:
            shift, least = s, cost
    for i, x in enumerate(ring):
        send(x, ring[(i + 1) % len(ring)], flow[i] - shift)
    trips = []
    ready = [v for v in range(1, n + 1) if waits[v] == 0]
    for x in ready:
        for y, w in out[x]:
            trips.append((x, y, w))
            waits[y] -= 1
            if waits[y] == 0:
                ready.append(y)
    return trips


def main():
    data = [int(x) for x in sys.stdin.buffer.read().split()]
    n = data[0]
    a = [0] + data[1:n + 1]
    b = [0] + data[n + 1:2 * n + 1]
    rest = data[2 * n + 1:]
    roads = [(rest[i], rest[i + 1], rest[i + 2]) for i in range(0, 3 * n, 3)]
    trips = cheapest_trips(n, a, b, roads)
    lines = [str(len(trips))]
    for x, y, w in trips:
        lines.append(f"{x} {y} {w}")
    print("\n".join(lines))


main()
