import sys


def dot(a, b):
    return sum(p * q for p, q in zip(a, b))


def whole(Q, q, A, b, E, f, x, u, v):
    value = dot(q, x)
    for i in range(len(x)):
        value += 0.5 * x[i] * dot(Q[i], x)
    for row, top, price in zip(A, b, u):
        value += price * (dot(row, x) - top)
    for row, aim, price in zip(E, f, v):
        value += price * (dot(row, x) - aim)
    return value


def check(Q, q, A, b, E, f, x, u, v):
    rules = sign = slack = slope = 0.0
    for row, top, price in zip(A, b, u):
        over = dot(row, x) - top
        rules = max(rules, over)
        sign = max(sign, -price)
        slack = max(slack, abs(price * over))
    for row, aim in zip(E, f):
        rules = max(rules, abs(dot(row, x) - aim))
    for j in range(len(x)):
        up, down = x[:], x[:]
        up[j] += 1
        down[j] -= 1
        change = whole(Q, q, A, b, E, f, up, u, v) - whole(Q, q, A, b, E, f, down, u, v)
        slope = max(slope, abs(change / 2))
    return [rules, sign, slack, slope]


def main():
    names = ["rules", "sign", "slack", "slope"]
    data = [float(z) for z in sys.stdin.read().split()]
    at = 1

    def table(rows, width):
        nonlocal at
        out = [data[at + i * width:at + (i + 1) * width] for i in range(rows)]
        at += rows * width
        return out

    for _ in range(int(data[0])):
        d, m, p, K = (int(z) for z in data[at:at + 4])
        at += 4
        Q = table(d, d)
        q = table(1, d)[0]
        limits = table(m, d + 1)
        exact = table(p, d + 1)
        for row in table(K, d + m + p):
            miss = check(Q, q, [r[:d] for r in limits], [r[d] for r in limits], [r[:d] for r in exact],
                         [r[d] for r in exact], row[:d], row[d:d + m], row[d + m:])
            word = "best"
            for name, z in zip(names, miss):
                if z > 1e-7:
                    word = name
                    break
            print(" ".join("%.9f" % z for z in miss), word)


main()
