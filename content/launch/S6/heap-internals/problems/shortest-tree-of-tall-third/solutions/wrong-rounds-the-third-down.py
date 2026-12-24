import sys
import heapq


def cut_offs(h):
    # Return the cut-off height after every tree.
    tall, rest, answer = [], [], []
    for t in range(1, len(h) + 1):
        x = h[t - 1]
        if tall and x > tall[0]:
            x = heapq.heappushpop(tall, x)
        heapq.heappush(rest, -x)
        if len(tall) < max(1, t // 3):
            heapq.heappush(tall, -heapq.heappop(rest))
        answer.append(tall[0])  # viz: cut
    return answer


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    print(*cut_offs(data[1:]))


main()
