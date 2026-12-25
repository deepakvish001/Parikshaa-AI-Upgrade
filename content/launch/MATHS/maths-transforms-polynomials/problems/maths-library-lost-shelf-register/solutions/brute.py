import sys


def root(x):
    step = 31623
    table = {}
    v = 1
    for j in range(step):
        table.setdefault(v, j)
        v = v * 3 % P
    back = pow(v, -1, P)
    for i in range(step + 1):
        if x in table:
            k = i * step + table[x]
            if k % 2:
                return None
            r = pow(3, k // 2, P)
            return min(r, P - r)
        x = x * back % P
    return None


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    c = [int(x) for x in data[1:]]
    a = [0] * n
    t = 0
    while t < n and c[t] == 0:
        t += 1
    if t < n:
        first = root(c[t]) if t % 2 == 0 else None
        if first is None:
            print(-1)
            return
        s = t // 2
        a[s] = first
        half = pow(2 * first, -1, P)
        for k in range(1, n - t):
            rest = c[t + k]
            for i in range(1, k):
                rest -= a[s + i] * a[s + k - i]
            a[s + k] = rest % P * half % P
    print(*a)


P = 998244353
main()
