import sys


def remove_staff(n, val, left, right, leavers):
    # Return the remaining numbers in top-first order.
    root = 1
    for x in leavers:
        above, node = 0, root
        while node and val[node] != x:
            above, node = node, left[node] if x < val[node] else right[node]
        if not node:
            continue
        if left[node] and right[node]:
            low_up, low = node, left[node]
            while right[low]:
                low_up, low = low, right[low]
            high_up, high = node, right[node]
            while left[high]:
                high_up, high = high, left[high]
            if x - val[low] <= val[high] - x:
                pick_up, pick = low_up, low
            else:
                pick_up, pick = high_up, high
            val[node] = val[pick]
            above, node = pick_up, pick
        child = left[node] or right[node]  # viz: unlink
        if not above:
            root = child
        elif left[above] == node:
            left[above] = child
        else:
            right[above] = child
    order, todo = [], [root] if root else []
    while todo:
        u = todo.pop()
        order.append(val[u])
        for c in (right[u], left[u]):
            if c:
                todo.append(c)
    return order


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    val, left, right = [0] * (n + 1), [0] * (n + 1), [0] * (n + 1)
    for i in range(1, n + 1):
        val[i], left[i], right[i] = map(int, data[3 * i - 2:3 * i + 1])
    q = int(data[3 * n + 1])
    leavers = [int(x) for x in data[3 * n + 2:3 * n + 2 + q]]
    print(*(remove_staff(n, val, left, right, leavers) or [-1]))


main()
