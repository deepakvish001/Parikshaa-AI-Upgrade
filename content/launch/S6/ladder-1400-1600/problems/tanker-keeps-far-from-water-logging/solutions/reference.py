import sys


def safest_route(grid):
    r, c = len(grid), len(grid[0])
    flat = "".join(grid)
    near = []
    for cell in range(r * c):
        a, b = cell // c, cell % c
        near.append([x * c + y for x, y in ((a + 1, b), (a - 1, b), (a, b + 1), (a, b - 1)) if 0 <= x < r and 0 <= y < c])
    gap = [0 if ch == "W" else -1 for ch in flat]
    queue = [cell for cell in range(r * c) if gap[cell] == 0]
    for cell in queue:
        for to in near[cell]:
            if gap[to] < 0:
                gap[to] = gap[cell] + 1
                queue.append(to)

    def walk(k):
        if gap[0] < k:
            return -1
        moves = [-1] * (r * c)
        moves[0] = 0
        todo = [0]
        for cell in todo:
            for to in near[cell]:
                if moves[to] < 0 and gap[to] >= k:
                    moves[to] = moves[cell] + 1
                    todo.append(to)
        return moves[-1]

    low, high, safety, length = 1, r + c, -1, -1
    while low <= high:
        mid = (low + high) // 2
        got = walk(mid)  # viz: try
        if got >= 0:
            safety, length, low = mid, got, mid + 1  # viz: up
        else:
            high = mid - 1
    return safety, length


def main():
    data = sys.stdin.read().split()
    print(*safest_route(data[2:]))


main()
