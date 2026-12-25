import sys


import heapq


def best_line(m, row, pairs):
    # pairs is a list of friendly (u, v). Return the smallest reachable row.
    friend = [[a == b for b in range(m + 1)] for a in range(m + 1)]
    for u, v in pairs:
        friend[u][v] = friend[v][u] = True
    end = len(row)
    where = [[] for _ in range(m + 1)]
    for i in range(end - 1, -1, -1):
        where[row[i]].append(i)
    head = [w[-1] if w else end for w in where]
    foes = [[y for y in range(1, m + 1) if not friend[x][y]] for x in range(m + 1)]
    under = [[] for _ in range(end)]
    wait = [0] * end
    for i in range(1, end):
        if not friend[row[i - 1]][row[i]] or row[i - 1] == row[i]:
            under[i - 1].append(i)
            wait[i] += 1
    ready = [(row[i], i) for i in range(end) if not wait[i]]
    heapq.heapify(ready)
    line = []
    while ready:
        x, i = heapq.heappop(ready)
        line.append(x)
        for j in under[i]:
            wait[j] -= 1
            if not wait[j]:
                heapq.heappush(ready, (row[j], j))
    return line
    made = []
    for _ in range(end):
        for x in range(1, m + 1):
            at = head[x]
            if at == end:
                continue
            for y in foes[x]:
                if head[y] < at:
                    break
            else:
                made.append(x)  # viz: take
                where[x].pop()
                head[x] = where[x][-1] if where[x] else end
                break
    return made


def main():
    v = list(map(int, sys.stdin.read().split()))
    n, m, k = v[0], v[1], v[2]
    row = v[3:3 + n]
    pairs = [(v[3 + n + 2 * i], v[4 + n + 2 * i]) for i in range(k)]
    print(*best_line(m, row, pairs))


main()
