import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, E, e = data[:3]
    jobs = sorted((data[5 + 4 * i], data[3 + 4 * i], data[4 + 4 * i], data[6 + 4 * i]) for i in range(n))
    seen = []
    time = cost = early = 0
    for d, a, b, c in jobs:
        time += a
        seen.append([c, a - b])
        while time > d:
            best = None
            for item in seen:
                if item[1] and (best is None or item[0] < best[0]):
                    best = item
            if early < E and (best is None or (early + 1) * e < best[0]):
                count = min(E - early, time - d)
                if best:
                    count = min(count, best[0] // e - early)
                cost += e * count * (2 * early + count + 1) // 2
                early += count
                time -= count
                continue
            if best is None:
                print(-1)
                return
            take = min(best[1], time - d)
            time -= take
            cost += take * best[0]
            best[1] -= take
    print(cost)


main()
