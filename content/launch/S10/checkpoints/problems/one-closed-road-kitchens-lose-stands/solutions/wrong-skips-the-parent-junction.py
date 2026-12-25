import sys


def worst_road(n, kind, u, v):
    # road i + 1 joins u[i] and v[i]; kind[j - 1] is junction j. Return (road, pairs).
    near = [[] for _ in range(n + 1)]
    for i in range(len(u)):
        near[u[i]].append((v[i], i + 1))
        near[v[i]].append((u[i], i + 1))
    all_k, all_s = kind.count("K"), kind.count("S")
    order = [0] * (n + 1)
    low = [0] * (n + 1)
    ks = [0] + [1 if c == "K" else 0 for c in kind]
    ss = [0] + [1 if c == "S" else 0 for c in kind]
    order[1] = low[1] = clock = 1
    best, road = 0, 0
    stack = [(1, 0, iter(near[1]))]
    while stack:
        x, came, rest = stack[-1]
        for y, i in rest:
            if len(stack) > 1 and y == stack[-2][0]:
                continue
            if order[y]:
                low[x] = min(low[x], order[y])
            else:
                clock += 1
                order[y] = low[y] = clock
                stack.append((y, i, iter(near[y])))
                break
        else:
            stack.pop()
            if stack:
                p = stack[-1][0]
                low[p] = min(low[p], low[x])
                ks[p] += ks[x]
                ss[p] += ss[x]
                pairs = 0
                if low[x] > order[p]:
                    pairs = ks[x] * (all_s - ss[x]) + (all_k - ks[x]) * ss[x]
                if pairs > best or (pairs == best and pairs > 0 and came < road):
                    best, road = pairs, came
                seen = best  # viz: back
    return road, best


def main():
    data = sys.stdin.read().split()
    n, kind = int(data[0]), data[2]
    u = [int(x) for x in data[3::2]]
    v = [int(x) for x in data[4::2]]
    print(*worst_road(n, kind, u, v))


main()
