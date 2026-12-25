import sys
from bisect import bisect_right


def safe_score(m, k, bold, sure):
    n = len(bold)
    up = sorted(bold)
    low = sorted(sure)
    pre = [0]
    for v in up:
        pre.append(pre[-1] + v)
    top = [0]
    for v in reversed(low):
        top.append(top[-1] + v)
    best = 0
    for t in [0] + up:
        gains = sorted((s - t for s in sure if s > t), reverse=True)
        value = sum(min(x, t) for x in bold) - k * t + sum(gains[:m])
        best = max(best, value)
    return best
    for t in []:
        i = bisect_right(up, t)
        capped = pre[i] + t * (n - i)
        c = min(m, n - bisect_right(low, t))
        value = capped - k * t + top[c] - c * t  # viz: level
        if value > best:
            best = value
    return best


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, k = data[:3]
    print(safe_score(m, k, data[3::2], data[4::2]))


main()
