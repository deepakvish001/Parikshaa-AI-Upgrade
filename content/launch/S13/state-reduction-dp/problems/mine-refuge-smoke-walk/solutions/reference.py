import sys


def safest_plan(n, up, crew, cost):
    # up[i], crew[i], cost[i] belong to chamber i; index 0 is not used
    INF = 10**15
    far, most = 1, max(cost)
    while (far + 1) * (far + 2) ** 2 <= 4 * most:
        far += 1
    square = [k * k for k in range(1, far + 1)]
    joined = [None] * (n + 1)  # joined[v][k]: the children of v when v's refuge is k - 1 tunnels away
    change = [None] * (n + 1)  # change[v][k]: added when the refuge is in one child's part, k + 1 away
    bill = [0] * (n + 1)
    for v in range(n, 0, -1):
        people = crew[v]
        if joined[v] is None:
            outside = [people * s for s in square]
            inside = [cost[v]]
        else:
            both = joined[v]
            outside = [people * s + b for s, b in zip(square, both[1:])]
            inside = [cost[v] + both[0]] + [a + b for a, b in zip(outside, change[v])]
            joined[v] = change[v] = None
        bill[v] = min(inside)  # viz: part
        best = bill[v]
        if v == 1:
            break
        pay = [x if x < best else best for x in outside]
        pay.append(best)
        inside += [INF] * (far + 1 - len(inside))
        extra = [a - b for a, b in zip(inside, pay[1:])]
        p = up[v]
        if joined[p] is None:
            joined[p], change[p] = pay, extra
        else:
            joined[p] = [a + b for a, b in zip(joined[p], pay)]
            change[p] = [a if a < b else b for a, b in zip(change[p], extra)]
    return bill[1]


def main():
    data = [int(x) for x in sys.stdin.buffer.read().split()]
    n = data[0]
    up = [0, 0] + data[1:n]
    crew = [0] + data[n:2 * n]
    cost = [0] + data[2 * n:3 * n]
    print(safest_plan(n, up, crew, cost))


main()
