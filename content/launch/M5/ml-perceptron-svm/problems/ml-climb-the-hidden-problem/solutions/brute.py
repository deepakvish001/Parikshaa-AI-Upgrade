import sys


def main():
    read = sys.stdin.readline
    for _ in range(int(read())):
        head = read().split()
        n, d, K = map(int, head[:3])
        price = {1: float(head[3]), -1: float(head[4])}
        rows, labels = [], []
        for _ in range(n):
            v = read().split()
            rows.append(list(map(float, v[:d])))
            labels.append(int(v[d]))
        Q = [[labels[i] * labels[j] * sum(p * q for p, q in zip(rows[i], rows[j])) for j in range(n)] for i in range(n)]
        a = [0.0] * n
        best = None
        for sweep in range(1, K + 1):
            order = list(range(n))
            if sweep % 2 == 0:
                order.reverse()
            for i in order:
                top = price[labels[i]]
                others = sum(a[j] * Q[i][j] for j in range(n) if j != i)
                # D in a[i] alone: a[i] * (1 - others) - a[i]^2 * Q[i][i] / 2
                if Q[i][i] == 0:
                    a[i] = top
                else:
                    a[i] = min(top, max(0.0, (1 - others) / Q[i][i]))
            margins = [sum(a[j] * Q[i][j] for j in range(n)) for i in range(n)]
            square = sum(p * q for p, q in zip(a, margins))
            primal = square / 2 + sum(price[s] * max(0.0, 1 - m) for s, m in zip(labels, margins))
            dual = sum(a) - square / 2
            best = primal if best is None else min(best, primal)
            print("%.9f %.9f %.9f" % (primal, dual, best - dual + 0.0))
        print(" ".join("%.9f" % (sum(a[i] * labels[i] * rows[i][j] for i in range(n)) + 0.0) for j in range(d)))


main()
