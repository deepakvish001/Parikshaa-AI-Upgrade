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

def boosters(n, reach, u, v, w):
    order, par, up = root_tree(n, 1, u, v, w)
    longest = [0] * (n + 1)
    for x in order[1:]:
        longest[par[x]] = max(longest[par[x]], up[x])
    after = [0] * (n + 1)
    total = 0
    for x in order:
        gone = after[par[x]] + up[x] if x != 1 else 0
        if longest[x] and gone + longest[x] >= reach:
            total += 1
            gone = 0
        after[x] = gone  # viz: joint
    return total


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(boosters(data[0], data[1], data[2::3], data[3::3], data[4::3]))


main()
