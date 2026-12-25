import sys


def dead_stretches(a, ls, rs, ws):
    # section i has strength a[i - 1]; question j looks at sections ls[j]..rs[j] with force ws[j].
    n = len(a)
    tree = [0] * (n + 1)

    def add(i, v):
        while i <= n:
            tree[i] += v
            i += i & -i

    def total(i):
        s = 0
        while i > 0:
            s += tree[i]
            i -= i & -i
        return s

    falls = [i for i in range(1, n) if a[i - 1] > a[i]]
    on = sorted(falls, key=lambda i: a[i])
    off = sorted(falls, key=lambda i: a[i - 1])
    x = y = 0
    answer = [0] * len(ls)
    for j in sorted(range(len(ls)), key=ws.__getitem__):
        w, l, r = ws[j], ls[j], rs[j]
        while x < len(on) and a[on[x]] < w:
            add(on[x] + 1, 1)  # viz: on
            x += 1
        while y < len(off) and a[off[y] - 1] < w:
            add(off[y] + 1, -1)  # viz: off
            y += 1
        answer[j] = (a[l - 1] < w) + total(r) - total(l)  # viz: ask
    return answer


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, q = data[0], data[1]
    rest = data[2 + n:]
    for x in dead_stretches(data[2:2 + n], rest[0:3 * q:3], rest[1:3 * q:3], rest[2:3 * q:3]):
        print(x)


main()
