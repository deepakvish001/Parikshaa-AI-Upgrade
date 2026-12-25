import sys
import heapq


def main():
    data = sys.stdin.read().split()
    m, B, c, r = [int(x) for x in data[:4]]
    t = [int(x) for x in data[4:]]
    queue = [(x, 1, x) for x in t]
    heapq.heapify(queue)
    finish = 0
    for _ in range(B):
        finish, done, x = heapq.heappop(queue)
        after = finish + x + (r if done % c == 0 else 0)
        heapq.heappush(queue, (after, done + 1, x))
    print(finish)


main()
