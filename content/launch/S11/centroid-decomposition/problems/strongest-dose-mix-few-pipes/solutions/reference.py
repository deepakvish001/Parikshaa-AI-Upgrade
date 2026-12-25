import sys


def strongest_mix(n, k, u, v, c):
    adj = [[] for _ in range(n + 1)]
    for e in range(n - 1):
        adj[u[e]].append((v[e], e))
        adj[v[e]].append((u[e], e))
    gone = [False] * (n + 1)
    up = [0] * (n + 1)
    pe = [0] * (n + 1)
    size = [0] * (n + 1)

    def walk(root, parent):
        up[root] = parent
        part = [root]
        for x in part:
            for y, e in adj[x]:
                if y != up[x] and not gone[y]:
                    up[y] = x
                    pe[y] = e
                    part.append(y)
        return part

    def centre_of(part):
        for x in part:
            size[x] = 1
        for x in reversed(part):
            if 2 * size[x] >= len(part):
                return x
            size[up[x]] += size[x]
    best = 0
    mix = [0] * (n + 1)
    used = [0] * (n + 1)
    todo = [1]
    while todo:
        centre = centre_of(walk(todo.pop(), 0))
        gone[centre] = True
        mix[centre] = used[centre] = 0
        zero = [0]
        one = [0]
        low = [0]
        node = 0
        for bit in range(15, -1, -1):
            zero.append(0)
            one.append(0)
            low.append(0)
            zero[node] = len(low) - 1
            node = len(low) - 1
        for b, first in adj[centre]:
            if gone[b]:
                continue
            pe[b] = first
            branch = walk(b, centre)
            for x in branch:
                value = mix[x] = mix[up[x]] ^ c[pe[x]]
                long = used[x] = used[up[x]] + 1
                room = k - long
                if room < 0:
                    continue
                node = got = 0
                for bit in range(15, -1, -1):
                    if value >> bit & 1:
                        want, same = zero[node], one[node]
                    else:
                        want, same = one[node], zero[node]
                    if want and low[want] <= room:
                        node = want
                        got |= 1 << bit
                    else:
                        node = same
                if got > best:
                    best = got
            for x in branch:
                value = mix[x]
                long = used[x]
                if long > k:
                    continue
                node = 0
                for bit in range(15, -1, -1):
                    side = one if value >> bit & 1 else zero
                    child = side[node]
                    if not child:
                        child = side[node] = len(low)
                        zero.append(0)
                        one.append(0)
                        low.append(long)
                    elif long < low[child]:
                        low[child] = long
                    node = child
            todo.append(b)
        found = best  # viz: centre
    return best


def main():
    d = list(map(int, sys.stdin.read().split()))
    n, k = d[0], d[1]
    print(strongest_mix(n, k, d[2::3], d[3::3], d[4::3]))


main()
