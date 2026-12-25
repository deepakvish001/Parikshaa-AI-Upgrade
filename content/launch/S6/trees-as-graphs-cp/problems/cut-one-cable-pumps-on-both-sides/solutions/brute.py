import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    load = data[1:n + 1]
    pump = data[n + 1:2 * n + 1]
    rows = data[2 * n + 1:]
    near = [[] for _ in range(n + 1)]
    for i in range(n - 1):
        a, b = rows[2 * i], rows[2 * i + 1]
        near[a].append((b, i))
        near[b].append((a, i))
    options = []
    for cut in range(n - 1):
        start = rows[2 * cut]
        seen = {start}
        stack = [start]
        heavy = rooms = 0
        while stack:
            x = stack.pop()
            heavy += load[x - 1]
            rooms += pump[x - 1]
            for y, i in near[x]:
                if i != cut and y not in seen:
                    seen.add(y)
                    stack.append(y)
        if rooms > 0 and sum(pump) - rooms > 0:
            options.append((abs(sum(load) - 2 * heavy), cut + 1))
    if options:
        d, c = min(options)
        print(c, d)
    else:
        print(-1)


main()
