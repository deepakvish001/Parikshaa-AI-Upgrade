import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    r, c = data[:2]
    a = [data[2 + i * c:2 + (i + 1) * c] for i in range(r)]
    w = [data[2 + (r + i) * c:2 + (r + i + 1) * c] for i in range(r)]
    if c > r:
        a, w = list(zip(*a)), list(zip(*w))
        r, c = c, r
    values = sorted({x for row in a for x in row})
    # the last c new settings, oldest first -> least cost
    best = {(values[0],) * c: 0}
    for i in range(r):
        for j in range(c):
            after = {}
            for state, cost in best.items():
                floor = state[0]
                if j and state[-1] > floor:
                    floor = state[-1]
                for x in values:
                    if x >= floor:
                        now = state[1:] + (x,)
                        total = cost + w[i][j] * abs(a[i][j] - x)
                        if total < after.get(now, total + 1):
                            after[now] = total
            best = after
    print(min(best.values()))


main()
