import sys


def best_with_road(n, u, v, w):
    # Road i joins u[i] and v[i], strength w[i]. Return n - 1 answers.
    near = [[] for _ in range(n + 1)]
    for i in range(n - 1):
        near[u[i]].append((v[i], i))
        near[v[i]].append((u[i], i))
    par = [0] * (n + 1)
    road = [-1] * (n + 1)
    order = [1]
    for x in order:
        for y, i in near[x]:
            if y != par[x]:
                par[y] = x
                road[y] = i
                order.append(y)
    free = [0] * (n + 1)
    full = [0] * (n + 1)
    top = [0] * (n + 1)
    second = [0] * (n + 1)
    gain = [0] * (n + 1)
    for x in reversed(order[1:]):
        p = par[x]
        full[x] = free[x] + top[x]
        gain[x] = w[road[x]] + free[x] - full[x]
        free[p] += full[x]
        if gain[x] > top[p]:
            top[p], second[p] = gain[x], top[p]
        elif gain[x] > second[p]:
            second[p] = gain[x]
    above = [0] * (n + 1)
    above_free = [0] * (n + 1)
    above_gain = [0] * (n + 1)
    answers = [0] * (n - 1)
    for x in order[1:]:
        p = par[x]
        rest = free[p] + above[p] - full[x]
        other = second[p] if gain[x] == top[p] else top[p]
        above_free[x] = rest
        above[x] = rest + max(other, above_gain[p])
        above_gain[x] = w[road[x]] + above_free[x] - above[x]
        answers[road[x]] = w[road[x]] + free[x] + rest  # viz: road
    return answers


def main():
    d = sys.stdin.read().split()
    n = int(d[0])
    u = [int(x) for x in d[1::3]]
    v = [int(x) for x in d[2::3]]
    w = [int(x) for x in d[3::3]]
    print(*best_with_road(n, u, v, w))


main()
