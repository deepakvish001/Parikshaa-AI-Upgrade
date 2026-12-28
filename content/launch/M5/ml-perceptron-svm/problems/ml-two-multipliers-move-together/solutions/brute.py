import sys


def main():
    read = sys.stdin.readline
    tiny = 1e-9
    for _ in range(int(read())):
        head = read().split()
        n, q = int(head[0]), int(head[1])
        C, b = float(head[2]), float(head[3])
        y = list(map(int, read().split()))
        a = list(map(float, read().split()))
        K = [list(map(float, read().split())) for _ in range(n)]

        def goal(v):
            total = sum(v)
            for k in range(n):
                for m in range(n):
                    total -= v[k] * v[m] * y[k] * y[m] * K[k][m] / 2
            return total

        def score(v, k):
            return sum(v[m] * y[m] * K[m][k] for m in range(n))

        moves = 0
        for _ in range(q):
            i, j = map(int, read().split())
            same = y[i] == y[j]

            def moved(s):
                v = a[:]
                v[j] += s
                v[i] += -s if same else s
                return v

            # s keeps both values inside 0..C
            low, high = -a[j], C - a[j]
            if same:
                low, high = max(low, a[i] - C), min(high, a[i])
            else:
                low, high = max(low, -a[i]), min(high, C - a[i])
            now, up, down = goal(a), goal(moved(1)), goal(moved(-1))
            slope = (up - down) / 2
            curve = up + down - 2 * now
            if K[i][i] + K[j][j] - 2 * K[i][j] > tiny:
                s = min(high, max(low, -slope / curve))
            else:
                at_low = slope * low + curve * low * low / 2
                at_high = slope * high + curve * high * high / 2
                s, gain = (high, at_high) if at_high > at_low + tiny else (low, at_low)
                if gain <= tiny:
                    s = 0
            if abs(s) < tiny:
                continue
            moves += 1
            v = moved(s)
            # the b that makes the row's new score equal to its label
            own = [y[k] - score(v, k) for k in (i, j)]
            if tiny < v[i] < C - tiny:
                b = own[0]
            elif tiny < v[j] < C - tiny:
                b = own[1]
            else:
                b = (own[0] + own[1]) / 2
            v[i] = min(C, max(0.0, v[i]))
            v[j] = min(C, max(0.0, v[j]))
            a = v
        print("%d %.9f" % (moves, b + 0.0))
        print(" ".join("%.9f" % (v + 0.0) for v in a))


main()
