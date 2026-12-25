import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    days = [tuple(int(v) for v in data[1 + 4 * i:5 + 4 * i]) for i in range(n)]
    best = None
    for chosen in range(1 << n):
        total = 0
        possible = True
        for i in range(n):
            if chosen >> i & 1:
                total += days[i][2]
            if days[i][0] == 0:
                continue
            unit = None
            for j in range(i + 1):
                if chosen >> j & 1:
                    cost = days[j][1] + sum(days[k][3] for k in range(j, i))
                    if unit is None or cost < unit:
                        unit = cost
            if unit is None:
                possible = False
                break
            total += unit * days[i][0]
        if possible and (best is None or total < best):
            best = total
    print(best)


main()
