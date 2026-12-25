import heapq


def solve(prices, n):
    one, add, half, third = prices
    top = 3 * n + 10
    best = {n: 0}
    heap = [(0, n)]
    while heap:
        d, x = heapq.heappop(heap)
        if x == 0:
            return d
        if d > best[x]:
            continue
        moves = [(x - 1, one)]
        if x + 1 <= top:
            moves.append((x + 1, add))
        if x % 2 == 0:
            moves.append((x // 2, half))
        if x % 3 == 0:
            moves.append((x // 3, third))
        for y, w in moves:
            if d + w < best.get(y, 10**30):
                best[y] = d + w
                heapq.heappush(heap, (d + w, y))


def main():
    q = int(input())
    lists = [tuple(map(int, input().split())) for _ in range(2)]
    for _ in range(q):
        b, n = map(int, input().split())
        print(solve(lists[b - 1], n))


main()
