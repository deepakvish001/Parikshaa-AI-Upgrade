import sys


def cheapest_trips(p, q, s, t, x):
    # x lists the calls in order. Return the smallest total cost.
    spots = sorted(set(x + [s, t]))
    index = {v: i + 1 for i, v in enumerate(spots)}
    size = len(spots)
    far = 1 << 62
    trees = [[far] * (size + 1) for _ in range(4)]
    weight = (q, p)  # the van that would move from y: B in side 0, A in side 1
    add = [0, 0]
    low = [far, far]

    def put(side, y, value):
        w = weight[side]
        for tree, i, v in ((trees[2 * side], index[y], value - w * y), (trees[2 * side + 1], size + 1 - index[y], value + w * y)):
            while i <= size:
                if v < tree[i]:
                    tree[i] = v
                i += i & -i
        if value < low[side]:
            low[side] = value

    def ask(side, at):
        w = weight[side]
        found = []
        for tree, i in ((trees[2 * side], index[at]), (trees[2 * side + 1], size + 1 - index[at])):
            best = far
            while i:
                if tree[i] < best:
                    best = tree[i]
                i &= i - 1
            found.append(best)
        return min(found[0] + w * at, found[1] - w * at) + add[side]

    r = x[0]
    put(0, t, p * abs(r - s))
    put(1, s, q * abs(r - t))
    for at in x[1:]:
        new_a = ask(1, at)  # A moves to the call, B stays at r
        new_b = ask(0, at)
        add[0] += p * abs(at - r)
        add[1] += q * abs(at - r)  # viz: same
        put(0, r, new_a - add[0])
        put(1, r, new_b - add[1])  # viz: switch
        r = at
    return min(low[0] + add[0], low[1] + add[1])


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, p, q, s, t = data[:5]
    print(cheapest_trips(p, q, s, t, data[5:5 + n]))


main()
