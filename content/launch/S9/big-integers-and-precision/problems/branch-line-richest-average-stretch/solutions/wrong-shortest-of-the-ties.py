import sys


def best_stretch(parent, gain):
    # parent[i] and gain[i] for stations i = 1..n (index 0 unused). Return n lengths.
    n = len(gain) - 1
    kids = [[] for _ in range(n + 1)]
    for v in range(2, n + 1):
        kids[parent[v]].append(v)
    depth, total = [0] * (n + 1), [0] * (n + 1)
    hull = [0] * (n + 2)
    size = 1
    undo = [None] * (n + 1)
    answer = [0] * n
    stack = [1]
    while stack:
        v = stack.pop()
        if v < 0:
            place, old, size = undo[-v]
            hull[place] = old
            continue
        up = parent[v]
        depth[v] = depth[up] + 1
        total[v] = total[up] + gain[v]
        low, high = 0, size - 1
        while low < high:
            mid = (low + high + 1) // 2
            a, b = hull[mid - 1], hull[mid]
            if (total[b] - total[a]) * (depth[v] - depth[b]) <= (total[v] - total[b]) * (depth[b] - depth[a]):
                low = mid
            else:
                high = mid - 1
        answer[v - 1] = depth[v] - depth[hull[low]]  # viz: station
        undo[v] = (low + 1, hull[low + 1], size)
        hull[low + 1] = v
        size = low + 2
        stack.append(-v)
        stack.extend(kids[v])
    return answer


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    gain = [0] + [int(x) for x in data[1:n + 1]]
    parent = [0, 0] + [int(x) for x in data[n + 1:2 * n]]
    print(*best_stretch(parent, gain))


main()
