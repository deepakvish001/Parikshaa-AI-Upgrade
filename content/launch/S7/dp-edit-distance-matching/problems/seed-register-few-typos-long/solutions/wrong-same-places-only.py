import sys


def fixes_within(a, b, k):
    bad = sum(x != y for x, y in zip(a, b)) + abs(len(a) - len(b))
    return bad if bad <= k else -1
    n, m = len(a), len(b)
    if abs(n - m) > k:
        return -1
    off = k + 1
    far = [-10**9] * (2 * k + 3)
    for e in range(k + 1):
        new = far[:]
        for d in range(-e, e + 1):
            x = d + off
            i = 0 if e == 0 else max(far[x] + 1, far[x - 1] + 1, far[x + 1])
            i = min(i, n, m + d)
            if i < 0 or i - d < 0:
                continue
            step = 1
            while i + step <= n and i - d + step <= m and a[i:i + step] == b[i - d:i - d + step]:
                i += step
                step *= 2
            while step > 1:
                step //= 2
                if i + step <= n and i - d + step <= m and a[i:i + step] == b[i - d:i - d + step]:
                    i += step
            new[x] = i
        far = new
        reach = max(far)  # viz: round
        if far[n - m + off] >= n:
            return e
    return -1


def main():
    a, b, k = sys.stdin.read().split()
    print(fixes_within(a, b, int(k)))


main()
