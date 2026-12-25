import sys


def gas_readings(n, events):
    # events holds (1, a, b), (2, i), (3, c, g) and (4, c). Return the values of all readings.
    work = [e for e in events if e[0] >= 3]  # the leaks and the readings: the time line
    size = 1
    while size < len(work):
        size *= 2
    block = [[] for _ in range(2 * size)]

    def spread(a, b, first, last):  # open during work[first..last-1]
        first += size
        last += size
        while first < last:
            if first & 1:
                block[first].append((a, b))
                first += 1
            if last & 1:
                last -= 1
                block[last].append((a, b))
            first >>= 1
            last >>= 1

    tunnels = []
    now = 0
    for e in events:
        if e[0] == 1:
            tunnels.append((e[1], e[2], now))
        elif e[0] == 2:
            a, b, since = tunnels[e[1] - 1]
            spread(a, b, since, now)
            tunnels[e[1] - 1] = None
        else:
            now += 1
    for t in tunnels:
        if t is not None:
            spread(t[0], t[1], t[2], now)

    up = list(range(n + 1))
    many = [1] * (n + 1)
    tag = [0] * (n + 1)  # the meter of x is the sum of the tags from x up to its root
    hung = []
    readings = []

    def visit(node, first, width):
        if first >= len(work):
            return
        mark = len(hung)
        for a, b in block[node]:
            while up[a] != a:
                a = up[a]
            while up[b] != b:
                b = up[b]
            if a != b:
                if many[a] > many[b]:
                    a, b = b, a
                up[a] = b
                many[b] += many[a]
                tag[a] -= tag[b]
                hung.append(a)
        if width == 1:
            e = work[first]
            x = e[1]
            if e[0] == 3:
                while up[x] != x:
                    x = up[x]
                tag[x] += e[2]  # viz: leak
            else:
                meter = tag[x]
                while up[x] != x:
                    x = up[x]
                    meter += tag[x]
                readings.append(meter)  # viz: read
        else:
            visit(2 * node, first, width // 2)
            visit(2 * node + 1, first + width // 2, width // 2)
        while len(hung) > mark:
            a = hung.pop()
            b = up[a]
            tag[a] += tag[b]
            many[b] -= many[a]
            up[a] = a

    visit(1, 0, size)
    return readings


def main():
    lines = sys.stdin.buffer.read().split(b"\n")
    n, q = map(int, lines[0].split())
    events = [tuple(map(int, lines[i].split())) for i in range(1, q + 1)]
    print("\n".join(map(str, gas_readings(n, events))))


main()
