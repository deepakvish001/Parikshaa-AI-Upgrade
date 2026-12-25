import sys


def judge_spots(n, bell, paths):
    # bell[i] is '0' or '1' for spot i + 1; paths are (u, v). Return a string of W, L, D.
    back = [[] for _ in range(n)]
    left = [0] * n
    for u, v in paths:
        back[v - 1].append(u - 1)
        left[u - 1] += 1
    res = ["D"] * n
    queue = []
    for u in range(n):
        if left[u] == 0:
            res[u] = "L"
            queue.append(u)
    depth = [0] * n
    for v in queue:
        if depth[v] >= 40:
            continue
        good = (res[v] == "W") == (bell[v] == "1")
        for u in back[v]:
            left[u] -= 1  # viz: path
            if res[u] == "D" and (good or left[u] == 0):
                res[u] = "W" if good else "L"
                depth[u] = depth[v] + 1
                queue.append(u)
    return "".join(res)


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    paths = [(int(data[3 + 2 * i]), int(data[4 + 2 * i])) for i in range(m)]
    print(judge_spots(n, data[2], paths))


main()
