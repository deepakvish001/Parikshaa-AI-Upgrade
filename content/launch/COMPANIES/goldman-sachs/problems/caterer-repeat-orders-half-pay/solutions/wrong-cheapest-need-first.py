import sys
import heapq


def fewest_orders(money, target, need, pay):
    # Return the smallest number of orders, or -1.
    order = sorted(range(len(need)), key=lambda i: need[i])
    heap = []
    nxt = 0
    done = 0
    while money < target:
        while nxt < len(order) and need[order[nxt]] <= money:
            heapq.heappush(heap, (need[order[nxt]], -pay[order[nxt]]))
            nxt += 1
        if not heap:
            return -1
        key, best = heapq.heappop(heap)
        best = -best
        money += best  # viz: take
        done += 1
        if best > 1:
            heapq.heappush(heap, (key, -(best // 2)))
    return done


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, money, target = data[:3]
    print(fewest_orders(money, target, data[3:3 + 2 * n:2], data[4:4 + 2 * n:2]))


main()
