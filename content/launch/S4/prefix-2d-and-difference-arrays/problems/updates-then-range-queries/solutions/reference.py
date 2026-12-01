import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, m, q = int(data[0]), int(data[1]), int(data[2])
    a = [0] + [int(v) for v in data[3:3 + n]]   # a[1..n]; a[0] is not a shelf
    # Layer 1: the difference array of the updates. d[n + 1] catches an update that ends at shelf n.
    d = [0] * (n + 2)
    fin = [0] * (n + 1)
    pre = [0] * (n + 1)
    add = 0
    pos = 3 + n
    for _ in range(m):
        l, r, x = int(data[pos]), int(data[pos + 1]), int(data[pos + 2])
        pos += 3
        d[l] += x
        d[r + 1] -= x   # viz: update
    # Layer 2: one pass turns d into the packets added to each shelf, gives the final stock fin[i],
    # and builds pre[i] = fin[1] + ... + fin[i] for the questions.
    for i in range(1, n + 1):
        add += d[i]
        fin[i] = a[i] + add
        pre[i] = pre[i - 1] + fin[i]   # viz: shelf
    out = []
    for _ in range(q):
        l, r = int(data[pos]), int(data[pos + 1])
        pos += 2
        ans = pre[r] - pre[l - 1]
        out.append(ans)   # viz: query
    sys.stdout.write("\n".join(map(str, out)) + "\n")


main()
