import sys


def main():
    data = [int(v) for v in sys.stdin.read().split()]
    n = data[0]
    x, h, r, f = (data[1 + k * n:1 + (k + 1) * n] for k in range(4))
    clean = [0] + [10**18] * (n - 1)
    used = [0] + [10**18] * (n - 1)
    for i in range(1, n):
        for j in range(i):
            step = r[j] * (x[i] - x[j]) + f[i]
            if h[i] >= h[j]:
                clean[i] = min(clean[i], clean[j] + step)
                used[i] = min(used[i], used[j] + step)
            else:
                used[i] = min(used[i], clean[j] + step)
    print(min(clean[-1], used[-1]))


main()
