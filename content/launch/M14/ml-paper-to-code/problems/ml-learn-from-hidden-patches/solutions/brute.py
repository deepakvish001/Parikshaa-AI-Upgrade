import sys


def loss_of(cut, order, keep, Z, e, P, S, A):
    n, size, d = len(P), len(A[0]), len(e)
    total, hidden = 0.0, 0
    for b in range(len(cut)):
        table = [[e[c] + P[i][c] for c in range(d)] for i in range(n)]
        for r in range(keep):
            i = order[b][r]
            table[i] = [Z[b][r][c] + P[i][c] for c in range(d)]
        for i in order[b][keep:]:
            hidden += 1
            x = cut[b][i]
            mean = sum(x) / size
            var = sum((v - mean) ** 2 for v in x) / (size - 1)
            mixed = [sum(S[i][j] * table[j][c] for j in range(n)) for c in range(d)]
            for k in range(size):
                guess = sum(mixed[c] * A[c][k] for c in range(d))
                total += (guess - (x[k] - mean) / (var + 1e-6) ** 0.5) ** 2
    return total / (hidden * size) if hidden else 0.0


def main():
    data = iter(sys.stdin.read().split())

    def table(rows, cols):
        return [[float(next(data)) for _ in range(cols)] for _ in range(rows)]

    for _ in range(int(next(data))):
        B, H, W, C, p, percent, d = [int(next(data)) for _ in range(7)]
        images = [table(H, W * C) for _ in range(B)]
        n = (H // p) * (W // p)
        size = p * p * C
        keep = max(1, n * (100 - percent) // 100)
        noise = table(B, n)
        Z = [table(keep, d) for _ in range(B)]
        e = table(1, d)[0]
        P, S, A = table(n, d), table(n, n), table(d, size)
        cut = []
        for img in images:
            rows = []
            for top in range(0, H, p):
                for left in range(0, W, p):
                    rows.append([img[y][x * C + c] for y in range(top, top + p) for x in range(left, left + p) for c in range(C)])
            cut.append(rows)
        order = [sorted(range(n), key=lambda i: (row[i], i)) for row in noise]
        for b in range(B):
            shown = set(order[b][:keep])
            print(" ".join("0" if i in shown else "1" for i in range(n)))

        def slope(row, c):
            old = row[c]
            row[c] = old + 1
            up = loss_of(cut, order, keep, Z, e, P, S, A)
            row[c] = old - 1
            down = loss_of(cut, order, keep, Z, e, P, S, A)
            row[c] = old
            return (up - down) / 2

        print("%.8f" % loss_of(cut, order, keep, Z, e, P, S, A))
        for b in range(B):
            for r in range(keep):
                print(" ".join("%.8f" % slope(Z[b][r], c) for c in range(d)))
        print(" ".join("%.8f" % slope(e, c) for c in range(d)))


main()
