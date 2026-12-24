import sys


def good_walls(plan, k):
    # plan is a list of n strings of . and #. Return the number of good walls.
    n, m = len(plan), len(plan[0])
    cells = "".join(plan)
    near = []
    for v in range(n * m):
        r, c = divmod(v, m)
        near.append([a * m + b for a, b in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)) if 0 <= a < n and 0 <= b < m])
    label = [0] * (n * m)
    size = [0]
    for start in range(n * m):
        if cells[start] != "." or label[start]:
            continue
        hall = len(size)
        label[start] = hall
        stack = [start]
        count = 0
        while stack:
            v = stack.pop()
            count += 1
            for u in near[v]:
                if cells[u] == "." and not label[u]:
                    label[u] = hall
                    stack.append(u)
        size.append(count)
    good = 0
    for v in range(n * m):
        if cells[v] != "#":
            continue
        halls = {label[u] for u in near[v]}
        total = 1 + sum(size[h] for h in halls)  # viz: wall
        if total >= k:
            good += 1
    return good


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[2])
    print(good_walls(data[3:3 + n], k))


main()
