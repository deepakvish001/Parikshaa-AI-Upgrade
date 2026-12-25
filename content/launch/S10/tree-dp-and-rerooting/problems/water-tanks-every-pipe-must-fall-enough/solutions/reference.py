import sys


def tank_cost(n, a, w, parent, drop):
    # parent[i] and drop[i] are for tank i + 2; a[i] and w[i] for tank i + 1. Return the smallest cost.
    deep = [0] * (n + 1)
    for i in range(2, n + 1):
        deep[i] = deep[parent[i - 2]] + drop[i - 2]
    key, size = [0] * (n + 1), [0] * (n + 1)
    left, right, rank = [0] * (n + 1), [0] * (n + 1), [0] * (n + 1)
    top = [0] * (n + 1)

    def join(x, y):
        if not x:
            return y
        if not y:
            return x
        if key[x] < key[y]:
            x, y = y, x
        right[x] = join(right[x], y)
        if rank[left[x]] < rank[right[x]]:
            left[x], right[x] = right[x], left[x]
        rank[x] = rank[right[x]] + 1
        return x

    total = 0
    for v in range(n, 0, -1):
        height, weight = a[v - 1] + deep[v], w[v - 1]
        key[v], size[v], rank[v] = height, 2 * weight, 1
        heap = join(top[v], v)
        need = weight
        while need:
            take = min(need, size[heap])
            total += take * (key[heap] - height)  # viz: cut
            need -= take
            size[heap] -= take
            if not size[heap]:
                heap = join(left[heap], right[heap])
        if v > 1:
            p = parent[v - 2]
            top[p] = join(top[p], heap)  # viz: give
    return total


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n = data[0]
    print(tank_cost(n, data[1:n + 1], data[n + 1:2 * n + 1], data[2 * n + 1:3 * n], data[3 * n:4 * n - 1]))


main()
