import sys


def walk(n, links, root):
    # depth-first walk without recursion: visiting order, parent, visiting time, low
    near = [[] for _ in range(n + 1)]
    for a, b in links:
        near[a].append(b)
        near[b].append(a)
    up, tin, order, stack = [0] * (n + 1), [0] * (n + 1), [root], [root]
    tin[root] = 1
    left = [iter(x) for x in near]
    while stack:
        v = stack[-1]
        for x in left[v]:
            if not tin[x]:
                order.append(x)
                tin[x] = len(order)
                up[x] = v
                stack.append(x)
                break
        else:
            stack.pop()
    # low[v]: the earliest time seen from the part of the walk below v
    low = tin[:]
    for v in reversed(order):
        for x in near[v]:
            if tin[x] < low[v]:
                low[v] = tin[x]
        p = up[v]
        if p and low[v] < low[p]:
            low[p] = low[v]
    return order, up, tin, low


def clear_trips(n, links, c):
    # links[i] = (a, b) is a road with camera number c[i]. Return (pairs, sum of codes).
    order, up, tin, low = walk(n, links, 1)
    above = [0] * (n + 1)  # camera number of the road to the parent
    for (a, b), x in zip(links, c):
        if up[a] == b:
            above[a] = x
        elif up[b] == a:
            above[b] = x
    code, block = [0] * (n + 1), [0] * (n + 1)
    for v in order[1:]:
        p = up[v]
        code[v] = code[p] ^ above[v]
        block[v] = v if low[v] >= tin[p] else block[p]
    spoilt = [False] * (n + 1)
    for (a, b), x in zip(links, c):
        if code[a] ^ code[b] ^ x:
            spoilt[block[a] if tin[a] > tin[b] else block[b]] = True
    group = [0] * (n + 1)
    group[1] = 1
    size = [0] * (n + 1)
    size[1] = 1
    for v in order[1:]:
        group[v] = v if spoilt[block[v]] else group[up[v]]  # viz: group
        size[group[v]] += 1
    inside = [[] for _ in range(n + 1)]
    for v in range(1, n + 1):
        inside[group[v]].append(code[v])
    pairs = total = 0
    for codes in inside:
        for i, x in enumerate(codes):
            for y in codes[:i]:
                pairs += 1
                total += x ^ y
    return pairs, total


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    links = list(zip(data[2::3], data[3::3]))
    print(*clear_trips(data[0], links, data[4::3]))


main()
