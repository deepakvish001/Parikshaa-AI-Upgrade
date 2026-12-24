import sys


def root_tree(n, root, u, v, w=None):
    g = [[] for _ in range(n + 1)]
    for a, b, c in zip(u, v, w or [1] * len(u)):
        g[a].append((b, c))
        g[b].append((a, c))
    par = [0] * (n + 1)
    up = [0] * (n + 1)
    order = [root]
    for x in order:
        for y, c in g[x]:
            if y != par[x]:
                par[y] = x
                up[y] = c
                order.append(y)
    return order, par, up

def longest_test(n, u, v, w, old):
    code = [2 * c + o for c, o in zip(w, old)]
    order, par, up = root_tree(n, 1, u, v, code)
    none = [0] * (n + 1)
    one = [0] * (n + 1)
    best = 0
    for x in reversed(order[1:]):
        length, is_old = divmod(up[x], 2)
        if is_old:
            a, b = 0, none[x] + length
        else:
            a, b = none[x] + length, one[x] + length
        p = par[x]
        best = max(best, one[p] + a, none[p] + b, b, one[p])  # viz: join
        none[p] = max(none[p], a)
        one[p] = max(one[p], a, b)
    return max(best, one[1])


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(longest_test(data[0], data[1::4], data[2::4], data[3::4], data[4::4]))


main()
