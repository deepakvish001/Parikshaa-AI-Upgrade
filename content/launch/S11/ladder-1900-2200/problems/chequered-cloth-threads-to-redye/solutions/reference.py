import sys


def redye(n, m, demands):
    # demands holds (r, c, f). Return one number per demand, -1 for a rejected one.
    parent = list(range(n + m))
    flip = [0] * (n + m)
    zero = [1] * (n + m)
    one = [0] * (n + m)
    total = 0
    done = []
    for r, c, f in demands:
        u, v = r - 1, n + c - 1
        a = 0
        while parent[u] != u:
            a ^= flip[u]
            u = parent[u]
        b = 0
        while parent[v] != v:
            b ^= flip[v]
            v = parent[v]
        d = a ^ b ^ f
        if u == v:
            if d:
                done.append(-1)  # viz: bad
                continue
        else:
            if zero[u] + one[u] < zero[v] + one[v]:
                u, v = v, u
            total -= min(zero[u], one[u]) + min(zero[v], one[v])
            parent[v] = u
            flip[v] = d
            zero[u] += one[v] if d else zero[v]
            one[u] += zero[v] if d else one[v]
            total += min(zero[u], one[u])
        done.append(total)  # viz: ok
    return done


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, q = data[:3]
    demands = [tuple(data[3 + 3 * i: 6 + 3 * i]) for i in range(q)]
    print(*redye(n, m, demands), sep="\n")


main()
