import sys


def first_missing(entries, k):
    a = [abs(v) for v in entries]
    n = len(a)
    for i in range(n):
        while 1 <= a[i] <= n and a[a[i] - 1] != a[i]:
            j = a[i] - 1
            a[i], a[j] = a[j], a[i]  # viz: swap
    out = []
    for i in range(n):
        if a[i] != i + 1 and len(out) < k:  # viz: place
            out.append(i + 1)
    large = [False] * (k + 1)
    for v in a:
        if n < v <= n + k:
            large[v - n] = True
    step = 1
    while len(out) < k:
        if not large[step]:
            out.append(n + step)
        step += 1
    return out


def main():
    data = sys.stdin.read().split()
    print(*first_missing([int(x) for x in data[2:]], int(data[1])))


main()
