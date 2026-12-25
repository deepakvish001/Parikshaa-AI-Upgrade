import sys


M = 998244353


def expected_bill(a, wires):
    n = len(a)
    near = [[] for _ in range(n)]
    for u, v in wires:
        near[u - 1].append(v - 1)
        near[v - 1].append(u - 1)
    parent = [-1] * n
    order = [0]
    for v in order:
        for u in near[v]:
            if u != parent[v]:
                parent[u] = v
                order.append(u)
    hundred = pow(100, M - 2, M)
    off = []
    on = []
    for x in a:
        p = x * hundred % M
        off.append(((1 - p) % M, 0, 0))
        on.append((p, p, p))  # viz: bulb
    for c in reversed(order[1:]):
        v = parent[c]
        w0, s0, q0 = off[c]
        w1, s1, q1 = on[c]
        for side, joined in ((off, 0), (on, 1)):
            w, s, q = side[v]
            W = w0 + w1
            S = s0 + s1 - joined * w1
            Q = q0 + q1 - joined * (2 * s1 - w1)
            side[v] = (w * W % M, (s * W + w * S) % M, (q * W + 2 * s * S + w * Q) % M)  # viz: join
    return (off[0][1] + on[0][1]) ** 2 % M


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n = data[0]
    rest = data[n + 1:]
    print(expected_bill(data[1:n + 1], list(zip(rest[0::2], rest[1::2]))))


main()
