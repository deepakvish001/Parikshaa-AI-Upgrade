import sys
import heapq

def main():
    data = list(map(int, sys.stdin.read().split()))
    n, B = data[0], data[1]
    a = data[2:2 + n]
    d = data[2 + n:]
    total = sum(w * p * p for w, p in zip(a, d))
    heap = [(-w * (2 * p - 1), w, p) for w, p in zip(a, d)]
    heapq.heapify(heap)
    while B > 0 and heap:
        gain, w, p = heapq.heappop(heap)
        total += gain
        B -= 1
        if p > 1:
            heapq.heappush(heap, (-w * (2 * p - 3), w, p - 1))
    print(total)

main()
