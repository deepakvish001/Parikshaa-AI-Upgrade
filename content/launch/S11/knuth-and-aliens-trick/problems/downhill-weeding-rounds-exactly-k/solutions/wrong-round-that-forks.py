import sys


def best_rounds(n, k, p, a):
    # p and a are indexed from 1; p[i] is for i = 2..n. Return the best profit.
    big = 1 << 17

    def solve(fee):
        cost = fee * big + 1
        total = [0] * (n + 1)
        grow = [-cost] * (n + 1)
        for v in range(n, 0, -1):
            below = total[v]
            start = a[v] * big + below + grow[v]
            best = start if start > below else below
            up = p[v]
            total[up] += best
            if start - best > grow[up]:
                grow[up] = start - best
            elif grow[up] > -cost and start - best > -cost:
                if start - best + cost > 0:
                    grow[up] += start - best + cost
        score = total[0]
        runs = (-score) % big
        return (score + runs) // big, runs

    low, high = -100000000, 100000000
    while low < high:
        mid = (low + high) // 2
        value, runs = solve(mid)  # viz: fee
        if runs <= k:
            high = mid
        else:
            low = mid + 1
    return solve(low)[0] + low * k


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    a = [0] + [int(v) for v in data[2 : 2 + n]]
    p = [0, 0] + [int(v) for v in data[2 + n :]]
    print(best_rounds(n, k, p, a))


main()
