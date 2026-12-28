import sys


def nearest(v):
    low = int(v // 1)
    return low if v - low < 0.5 else low + 1


def small(W, b):
    big = max(abs(v) for row in W for v in row)
    if big == 0:
        return W
    gap = big / (2 ** (b - 1) - 1)
    return [[gap * nearest(v / gap) for v in row] for row in W]


def answer(x, layers):
    for place, (W, c) in enumerate(layers):
        out = []
        for j in range(len(c)):
            v = c[j]
            for i in range(len(x)):
                v += x[i] * W[i][j]
            if place < len(layers) - 1 and v < 0:
                v = 0.0
            out.append(v)
        x = out
    return x


def main():
    data = sys.stdin.read().split()
    at = 1

    def table(r, c):
        nonlocal at
        rows = [[float(v) for v in data[at + i * c:at + i * c + c]] for i in range(r)]
        at += r * c
        return rows

    for _ in range(int(data[0])):
        L, n, b, m = (int(v) for v in data[at:at + 4])
        d = [int(v) for v in data[at + 4:at + 5 + L]]
        at += 5 + L
        X = table(n, d[0])
        net = []
        for l in range(L):
            W = table(d[l], d[l + 1])
            net.append((W, table(1, d[l + 1])[0]))
        right = [answer(x, net) for x in X]

        def error(changed):
            layers = [(small(W, b), c) if l in changed else (W, c) for l, (W, c) in enumerate(net)]
            total = 0.0
            for x, good in zip(X, right):
                total += sum((p - q) ** 2 for p, q in zip(answer(x, layers), good))
            return total / (n * d[L])

        errors = [error({l}) for l in range(L)]
        left = list(range(L))
        kept = []
        for _ in range(m):
            most = max(errors[l] for l in left)
            pick = [l for l in left if errors[l] > most - 1e-9][0]
            left.remove(pick)
            kept.append(pick)
        print(" ".join("%.9f" % e for e in errors))
        print(" ".join(str(l + 1) for l in sorted(kept)) or "none")
        print("%.9f" % error(set(left)))


main()
