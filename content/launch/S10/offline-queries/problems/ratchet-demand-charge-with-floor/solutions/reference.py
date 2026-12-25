import sys


def demand_bills(a, ls, rs, fs):
    # a[i] is the load of day i + 1; question j covers days ls[j]..rs[j] with floor fs[j].
    n = len(a)
    asked = [[] for _ in range(n + 1)]
    for j, l in enumerate(ls):
        asked[l].append(j)
    day, low, run = [], [], []
    answer = [0] * len(ls)
    for l in range(n, 0, -1):
        load = a[l - 1]
        while day and -low[-1] <= load:
            day.pop()
            low.pop()
            run.pop()
        end = -day[-1] if day else n + 1
        run.append((run[-1] if run else 0) + load * (end - l))
        day.append(-l)
        low.append(-load)  # viz: push
        for j in asked[l]:
            r, f = rs[j], fs[j]
            k = bisect.bisect_left(day, -r)
            up = bisect.bisect_left(low, -f) - 1
            if up < 0 or -day[up] > r:
                answer[j] = f * (r - l + 1)  # viz: floor
            else:
                answer[j] = f * (-day[up] - l) + run[up] - run[k] - low[k] * (r + day[k] + 1)  # viz: ask
    return answer


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, q = data[0], data[1]
    rest = data[2 + n:]
    for x in demand_bills(data[2:2 + n], rest[0:3 * q:3], rest[1:3 * q:3], rest[2:3 * q:3]):
        print(x)


import bisect

main()
