import sys


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    near = [[] for _ in range(n)]
    for i in range(m):
        u, v = int(data[2 + 2 * i]) - 1, int(data[3 + 2 * i]) - 1
        near[u].append((v, 1 << (m - 1 - i)))
        near[v].append((u, 1 << (m - 1 - i)))
    walks = set()
    for home in range(n):
        seen = {(home, 0, 0)}
        todo = [(home, 0, 0)]
        for v, odd, flipped in todo:
            if v == home and odd == 0:
                walks.add(flipped)
            for u, bit in near[v]:
                state = (u, 1 - odd, flipped ^ bit)
                if state not in seen:
                    seen.add(state)
                    todo.append(state)
    start = int(data[-1], 2)
    reach = {start}
    todo = [start]
    for lamps in todo:
        for flipped in walks:
            if lamps ^ flipped not in reach:
                reach.add(lamps ^ flipped)
                todo.append(lamps ^ flipped)
    print(format(min(reach), "0%db" % m))


main()
