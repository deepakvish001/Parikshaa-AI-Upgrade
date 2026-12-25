import sys


def same(a, b, k):
    m = len(a)
    if len(b) != m:
        return False
    for start in range(m):
        for step in (1, -1):
            add = (b[0] - a[start]) % k
            if all((a[(start + step * t) % m] + add) % k == b[t] for t in range(m)):
                return True
    return False


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k = data[0], data[1]
    discs, at = [], 2
    for _ in range(n):
        m = data[at]
        discs.append(data[at + 1:at + 1 + m])
        at += 1 + m
    total = 0
    for j in range(n):
        for i in range(j):
            if same(discs[i], discs[j], k):
                total += 1
    print(total)


main()
