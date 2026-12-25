import sys


def busier_station(n, crowd, a, b):
    # crowd[1..n]; track i joins a[i] and b[i]. Return the list of helpers of stations 1..n.
    near = [[] for _ in range(n + 1)]
    for u, v in zip(a, b):
        near[u].append(v)
        near[v].append(u)
    helper = [0] * (n + 1)
    path = [0] * (n + 1)
    size = 0
    undo = [None] * (n + 1)
    todo = [(1, 0)]
    while todo:
        v, parent = todo.pop()
        if v < 0:
            place, old, length = undo[-v]
            path[place] = old
            size = length
            continue
        low, high = 0, size
        while low < high:
            mid = (low + high) // 2
            if crowd[path[mid]] >= crowd[v]:
                low = mid + 1
            else:
                high = mid
        helper[v] = path[low - 1] if low else 0  # viz: help
        undo[v] = (low, path[low], size)
        path[low] = v
        size = low + 1
        todo.append((-v, parent))
        for w in near[v]:
            if w != parent:
                todo.append((w, v))
    return helper[1:]


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    crowd = [0] + data[1:n + 1]
    ends = data[n + 1:]
    print(*busier_station(n, crowd, ends[0::2], ends[1::2]))


main()
