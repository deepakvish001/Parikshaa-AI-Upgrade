import sys


def first_room(s, a, x, k):
    # s is the row at minute 0, a the departures, (x[j], k[j]) the questions. Return the minutes.
    n = len(s)
    parent = list(range(n + 2))
    size = [1] * (n + 2)
    free = [False] * (n + 2)
    waiting = [[] for _ in range(n + 2)]
    for j in range(len(x)):
        heappush(waiting[x[j]], (k[j], j))
    answer = [-1] * len(x)

    def find(v):
        while parent[v] != v:
            parent[v] = parent[parent[v]]
            v = parent[v]
        return v

    def open_stand(v, t):
        free[v] = True
        root = v
        for side in (v - 1, v + 1):
            if free[side]:
                other = find(side)
                if size[other] > size[root]:
                    root, other = other, root
                parent[other] = root
                size[root] += size[other]
                if len(waiting[other]) > len(waiting[root]):
                    waiting[root], waiting[other] = waiting[other], waiting[root]
                for item in waiting[other]:
                    heappush(waiting[root], item)
        heap = waiting[root]
        while heap and heap[0][0] <= size[root]:
            answer[heappop(heap)[1]] = t

    for v in range(1, n + 1):
        if s[v - 1] == "0":
            open_stand(v, 0)  # viz: open
    for t, v in enumerate(a, 1):
        open_stand(v, t)  # viz: leave
    return answer


def main():
    data = sys.stdin.read().split()
    n, m, q = int(data[0]), int(data[1]), int(data[2])
    s = data[3]
    a = [int(v) for v in data[4:4 + m]]
    rest = [int(v) for v in data[4 + m:]]
    print(*first_room(s, a, rest[0:2 * q:2], rest[1:2 * q:2]))


from heapq import heappush, heappop

main()
