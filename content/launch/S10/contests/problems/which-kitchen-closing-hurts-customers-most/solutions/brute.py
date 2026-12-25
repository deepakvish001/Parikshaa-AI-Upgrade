import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, k = data[:3]
    customers = data[3:3 + n]
    kitchens = data[3 + n:3 + n + k]
    rest = data[3 + n + k:]
    roads = [rest[3 * i:3 * i + 3] for i in range(m)]
    far = 10**12

    def times(open_ones):
        best = [far] * (n + 1)
        for x in open_ones:
            best[x] = 0
        changed = True
        while changed:
            changed = False
            for u, v, w in roads:
                if best[u] + w < best[v]:
                    best[v] = best[u] + w
                    changed = True
        return best

    before = times(kitchens)
    answer = None
    for closed in kitchens:
        after = times([x for x in kitchens if x != closed])
        stranded = extra = 0
        for v in range(1, n + 1):
            if before[v] < far:
                if after[v] == far:
                    stranded += customers[v - 1]
                else:
                    extra += customers[v - 1] * (after[v] - before[v])
        key = (stranded, extra, -closed)
        if answer is None or key > answer:
            answer = key
    print(-answer[2], answer[0], answer[1])


main()
