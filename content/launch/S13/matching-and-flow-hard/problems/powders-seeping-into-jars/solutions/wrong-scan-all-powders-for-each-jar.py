import sys


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, m = data[:2]
    cut = 2 + 2 * n
    a, t, b, s = data[2:cut:2], data[3:cut:2], data[cut::2], data[cut + 1::2]
    spare = sum(a) - sum(b)
    if spare < 0:
        print(-1)
        return
    order = sorted(zip(b, s), key=lambda p: p[0] / p[1])
    k, held, width = 1, 0, 0
    for i in sorted(range(n), key=lambda i: -a[i] / t[i]):
        held += a[i]
        width += t[i]
        need, fine = held - spare, sum(s)
        if need <= 0:
            continue
        for x, y in order:
            if need * y <= fine * x:
                break
            need -= x
            fine -= y
        k = max(k, -(-need // (fine * width)))
    print(k)


main()
