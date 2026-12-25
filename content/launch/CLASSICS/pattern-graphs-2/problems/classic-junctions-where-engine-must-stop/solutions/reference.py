import sys


def safe_junctions(n, tracks):
    # tracks holds pairs (u, v). Return the safe junctions in increasing order.
    left = [0] * (n + 1)
    back = [[] for _ in range(n + 1)]
    for u, v in tracks:
        left[u] += 1
        back[v].append(u)
    queue = [j for j in range(1, n + 1) if left[j] == 0]
    head = 0
    while head < len(queue):
        at = queue[head]  # viz: take
        head += 1
        for u in back[at]:
            left[u] -= 1  # viz: drop
            if left[u] == 0:
                queue.append(u)
    return [j for j in range(1, n + 1) if left[j] == 0]


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    tracks = [(int(data[2 + 2 * i]), int(data[3 + 2 * i])) for i in range(m)]
    found = safe_junctions(n, tracks)
    print(len(found))
    print(*found)


main()
