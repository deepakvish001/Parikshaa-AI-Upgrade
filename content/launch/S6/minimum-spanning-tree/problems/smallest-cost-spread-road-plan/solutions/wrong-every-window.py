import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    roads = [data[i:i + 3] for i in range(2, 2 + 3 * m, 3)]
    if n == 1:
        print(0, 0)
        return
    costs = sorted(set(r[2] for r in roads))
    best = None
    for low in costs:
        for high in costs:
            if high < low:
                continue
            inside = {1}
            total = 0
            while len(inside) < n:
                pick = None
                for u, v, c in roads:
                    if low <= c <= high and (u in inside) != (v in inside):
                        if pick is None or c < pick[0]:
                            pick = (c, v if u in inside else u)
                if pick is None:
                    break
                total += pick[0]
                inside.add(pick[1])
            if len(inside) == n and (best is None or (high - low, total) < best):
                best = (high - low, total)
    if best is None:
        print(-1)
    else:
        print(*best)


main()
