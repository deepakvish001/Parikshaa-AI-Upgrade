import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k = data[0], data[1]
    c = [0] + data[2:2 + n]
    near = [[] for _ in range(n + 1)]
    for i in range(2 + n, len(data), 2):
        near[data[i]].append(data[i + 1])
        near[data[i + 1]].append(data[i])
    up = [0] * (n + 1)
    order = [1]
    for v in order:
        for u in near[v]:
            if u != up[v]:
                up[u] = v
                order.append(u)
    done = [False] * (n + 1)
    left = [0] * (n + 1)
    has = [False] * (n + 1)
    total = 0
    for v in reversed(order):
        if done[v]:
            continue
        p = up[v]
        if p and has[p] and left[p]:
            left[p] -= 1
        elif p and not has[p] and c[p] <= 2 * c[v]:
            has[p] = True
            done[p] = True
            total += c[p]
            left[p] = k - 1
        else:
            has[v] = True
            total += c[v]
            left[v] = k
        done[v] = True
    print(total)


main()
