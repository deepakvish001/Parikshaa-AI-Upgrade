import sys


def pole_pairs(n, parent, colour):
    # parent[i], colour[i] ("R" or "B") for i = 1..n. Return the three counts.
    blue, red, above, side, same = [0], [0], [0], [0], [0]
    node = [0] * (n + 1)
    for i in range(1, n + 1):
        p = node[parent[i]]
        child = red if colour[i] == "R" else blue
        if child[p] == 0:
            child[p] = len(above)
            above.append(p)
            side.append(colour[i])
            blue.append(0)
            red.append(0)
            same.append(0)
        node[i] = child[p]
        same[child[p]] += 1
    size = len(above)
    inside = same + [0]
    for v in range(size - 1, 0, -1):
        inside[above[v]] += inside[v]
    start = [0] * size  # designs that stand before the whole branch of v
    before = [0] * size  # designs that stand before v itself
    for v in range(size):
        p = above[v]
        if v > 0:
            start[v] = before[p] + same[p] if side[v] == "R" else start[p]
        before[v] = start[v] + (inside[blue[v]] if blue[v] else 0)
    twin = [0] * size  # the node opposite to v, or -1
    lower = [0] * size  # designs that stand before the opposite of v
    rani = equal = 0
    for v in range(1, size):
        q = twin[above[v]]
        want = 0
        if q >= 0:
            want = blue[q] if side[v] == "R" else red[q]
        twin[v] = want if want > 0 else -1
        if want > 0:
            lower[v] = before[want]
        elif q < 0:
            lower[v] = lower[above[v]]
        else:
            lower[v] = before[q] if side[v] == "R" else before[q] + same[q]
        opposite = same[want] if want > 0 else 0
        equal += same[v] * opposite
        rani += same[v] * (n - lower[v] - opposite)  # viz: add
    if red[0]:
        rani -= inside[red[0]]  # a design is not a pair with itself
    rani //= 2
    equal //= 2
    return rani, equal, n * (n - 1) // 2 - rani - equal


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    print(*pole_pairs(n, [0] + [int(x) for x in data[1:n + 1]], " " + data[n + 1]))


main()
