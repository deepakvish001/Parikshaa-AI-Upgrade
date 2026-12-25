import sys


def main():
    data = sys.stdin.read().split()
    n, m, kits = int(data[0]), int(data[1]), int(data[2])
    trays = []
    for row in data[3:3 + m]:
        trays.append({i for i in range(n) if row[i] == "1"})

    def need(suspects, left):
        if len(suspects) == 1:
            return 0
        best = float("inf")
        if left == 0:
            return best
        for tray in trays:
            inside = suspects & tray
            outside = suspects - tray
            if inside and outside:
                worst = 1 + need(inside, left - 1)
                if worst < best:
                    best = min(best, max(worst, 1 + need(outside, left)))
        return best

    result = need(set(range(n)), kits)
    print(-1 if result == float("inf") else result)


main()
