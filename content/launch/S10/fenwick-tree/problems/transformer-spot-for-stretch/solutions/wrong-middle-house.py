import sys


def transformer_spots(n, place, load, ops):
    # place[i], load[i] for house i+1. ops: list of (type, a, b). Return a list of (house, loss).
    value = [0] * (n + 1)
    tw = [0] * (n + 1)
    tp = [0] * (n + 1)

    def put(i, x):
        dw = x - value[i]
        dp = dw * place[i - 1]
        value[i] = x
        while i <= n:
            tw[i] += dw
            tp[i] += dp
            i += i & -i

    def sums(i):
        a = b = 0
        while i:
            a += tw[i]
            b += tp[i]
            i &= i - 1
        return a, b

    for i in range(1, n + 1):
        put(i, load[i - 1])
    out = []
    top = 1 << (n.bit_length() - 1)
    for t, l, r in ops:
        if t == 1:
            put(l, r)
            continue
        w0, p0 = sums(l - 1)
        w1, p1 = sums(r)
        total = w1 - w0
        if total == 0:
            out.append((l, 0))
            continue
        need = w0 + (total + 1) // 2
        at = 0
        step = top
        while step:
            if at + step <= n and tw[at + step] < need:  # viz: down
                at += step
                need -= tw[at]
            step >>= 1
        s = (l + r) // 2
        wm, pm = sums(s)
        x = place[s - 1]
        loss = x * (wm - w0) - (pm - p0) + (p1 - pm) - x * (w1 - wm)
        out.append((s, loss))  # viz: found
    return out


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    it = iter(data[2 + 2 * n:])
    for s, loss in transformer_spots(n, data[2:2 + n], data[2 + n:2 + 2 * n], list(zip(it, it, it))):
        print(s, loss)


main()
