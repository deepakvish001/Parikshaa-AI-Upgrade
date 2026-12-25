import sys


def split_shifts(n, roads):
    # roads is a list of (a, b) walkways. Return the string of shifts, or "-1".
    m = len(roads)
    near = [[] for _ in range(n + 1)]
    degree = [0] * (n + 1)
    for i, (a, b) in enumerate(roads):
        near[a].append((b, i))
        near[b].append((a, i))
        degree[a] += 1
        degree[b] += 1
    total = m
    for v in range(1, n + 1):
        if degree[v] % 2 == 1:
            near[v].append((0, total))
            near[0].append((v, total))
            total += 1
    used = [False] * total
    shift = ["M"] * total
    starts = [0] + [v for v in range(1, n + 1) if degree[v] >= 4] + list(range(1, n + 1))
    for start in starts:
        stack = [(start, -1)]
        tour = []
        while stack:
            v, came = stack[-1]
            mine = near[v]
            free = next((pair for pair in mine if not used[pair[1]]), None)
            if free is not None:
                to, e = free
                used[e] = True
                stack.append((to, e))
            else:
                stack.pop()
                if came >= 0:
                    tour.append(came)  # viz: tour
        if tour:
            if 1 <= start and degree[start] == 2 and len(tour) % 2 == 1:
                return "-1"
            for k, e in enumerate(tour):
                shift[e] = "M" if k % 2 == 0 else "E"  # viz: paint
    return "".join(shift[:m])


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    roads = [(int(data[2 + 2 * i]), int(data[3 + 2 * i])) for i in range(m)]
    print(split_shifts(n, roads))


main()
