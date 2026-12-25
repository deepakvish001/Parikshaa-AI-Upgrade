import sys


def dark_days(change, events):
    # events: list of (type, a, b). Return the answers of type 2.
    n = len(change)
    size = 1
    while size < n:
        size *= 2
    total = [0] * (2 * size)
    low = [0] * (2 * size)
    for i in range(n):
        total[size + i] = low[size + i] = change[i]

    def pull(v):
        a, b = 2 * v, 2 * v + 1
        total[v] = total[a] + total[b]
        low[v] = min(low[a], total[a] + low[b])

    for v in range(size - 1, 0, -1):
        pull(v)

    answers = []
    for kind, x, y in events:
        if kind == 1:
            v = size + x - 1
            total[v] = low[v] = y
            while v > 1:
                v //= 2
                pull(v)  # viz: pull
            continue
        pre = [0]
        for k in range(x - 1, n):
            pre.append(pre[-1] + total[size + k])
        lo, hi = 1, len(pre)
        while lo < hi:
            mid = (lo + hi) // 2
            if y + pre[mid] < 0:
                hi = mid
            else:
                lo = mid + 1
        answers.append(x + lo - 1 if lo < len(pre) else -1)
        continue
        charge, v, found = y, size + x - 1, -1
        while True:
            if charge + low[v] < 0:
                while v < size:
                    v *= 2
                    if charge + low[v] >= 0:
                        charge += total[v]
                        v += 1
                found = v - size + 1
                break
            charge += total[v]  # viz: skip
            while v % 2 == 1:
                v //= 2
            if v == 0:
                break
            v += 1
        answers.append(found)  # viz: tell
    return answers


def main():
    d = list(map(int, sys.stdin.read().split()))
    n, q = d[0], d[1]
    change = d[2:2 + n]
    events = [tuple(d[j:j + 3]) for j in range(2 + n, 2 + n + 3 * q, 3)]
    for a in dark_days(change, events):
        print(a)


main()
