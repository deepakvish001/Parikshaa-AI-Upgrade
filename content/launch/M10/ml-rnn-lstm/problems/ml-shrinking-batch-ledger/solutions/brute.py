import sys
import math


def reader():
    data = iter(sys.stdin.read().split())

    def table(rows, cols, kind=float):
        return [[kind(next(data)) for _ in range(cols)] for _ in range(rows)]

    return table


table = reader()
for _ in range(table(1, 1, int)[0][0]):
    N, D, H = table(1, 3, int)[0]
    lengths = table(1, N, int)[0]
    tokens = table(sum(lengths), D)
    W, U, b = table(D, H), table(H, H), table(1, H)[0]
    left, order = list(range(N)), []
    while left:
        top = left[0]
        for i in left:
            if lengths[i] > lengths[top]:
                top = i
        order.append(top)
        left.remove(top)
    begin, at = [], 0
    for size in lengths:
        begin.append(at)
        at += size
    sizes, pack, saved, s = [], [], 0, 0
    while any(size > s for size in lengths):
        live = [i for i in order if lengths[i] > s]
        sizes.append(len(live))
        pack += [begin[i] + s for i in live]
        saved += N - len(live)
        s += 1
    print(*order)
    print(len(sizes), *sizes)
    print(len(pack), *pack)
    print(saved)
    for i in range(N):
        h = [0.0] * H
        for x in tokens[begin[i]:begin[i] + lengths[i]]:
            h = [math.tanh(b[j] + sum(x[d] * W[d][j] for d in range(D)) + sum(h[g] * U[g][j] for g in range(H))) for j in range(H)]
        print(" ".join("%.6f" % v for v in h))
