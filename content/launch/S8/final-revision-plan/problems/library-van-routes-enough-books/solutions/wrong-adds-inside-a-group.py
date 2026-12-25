import sys


def first_days(books, routes, queries):
    # routes holds (u, v, t), queries holds (x, need), branches from 1. Return one day per query.
    boss = list(range(len(books) + 1))
    total = [0] + books
    waiting = [[] for _ in boss]
    answer = [-1] * len(queries)
    for i, (x, need) in enumerate(queries):
        if need <= total[x]:
            answer[i] = 0
        else:
            heapq.heappush(waiting[x], (need, i))

    def find(x):
        while boss[x] != x:
            boss[x] = boss[boss[x]]
            x = boss[x]
        return x

    for u, v, day in sorted(routes, key=lambda route: route[2]):
        a, b = find(u), find(v)
        if a == b:
            total[a] += total[b]
            while waiting[a] and waiting[a][0][0] <= total[a]:
                answer[heapq.heappop(waiting[a])[1]] = day
            continue
        if len(waiting[a]) < len(waiting[b]):
            a, b = b, a
        boss[b] = a
        total[a] += total[b]  # viz: join
        for item in waiting[b]:
            heapq.heappush(waiting[a], item)
        waiting[b] = []
        while waiting[a] and waiting[a][0][0] <= total[a]:
            answer[heapq.heappop(waiting[a])[1]] = day  # viz: give
    return answer


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    books = data[3:3 + n]
    at = 3 + n
    routes = [tuple(data[j:j + 3]) for j in range(at, at + 3 * m, 3)]
    at += 3 * m
    queries = list(zip(data[at::2], data[at + 1::2]))
    print(*first_days(books, routes, queries))


import heapq

main()
