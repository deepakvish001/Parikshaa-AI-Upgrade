import sys
import heapq


def main():
    d = list(map(int, sys.stdin.read().split()))
    n, m, k, price = d[:4]
    goal = tuple(d[4:])
    start = (0,) * n
    best = {start: 0}
    heap = [(0, start)]
    while heap:
        cost, state = heapq.heappop(heap)
        if state == goal:
            print(cost)
            return
        if cost > best[state]:
            continue
        moves = []
        for i in range(n):
            for add in range(1, k + 1):
                if state[i] + add <= goal[i]:
                    moves.append((cost + 1, state[:i] + (state[i] + add,) + state[i + 1:]))
        grown = tuple(x * m for x in state)
        if all(x <= y for x, y in zip(grown, goal)):
            moves.append((cost + price, grown))
        for c, s in moves:
            if c < best.get(s, c + 1):
                best[s] = c
                heapq.heappush(heap, (c, s))


main()
