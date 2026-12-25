import sys


def smallest_cart(n, T, w, p):
    from collections import deque
    from heapq import heappush, heappop

    def least_time(C):
        total, load, far = 0, 0, 0
        for i in range(n):
            if load + w[i] > C:
                total += 2 * far
                load, far = 0, 0
            load += w[i]
            far = max(far, p[i])
        return total + 2 * far

    def unused(C):
        best = [0] * (n + 1)
        big = deque()
        heap = []
        gone = bytearray(n)
        low, load = 0, 0
        for i in range(n):
            far = p[i]
            while big and p[big[-1]] <= far:
                gone[big.pop()] = 1
            if big:
                j = big[-1]
                heappush(heap, (best[j + 1] + 2 * far, j, i))
            big.append(i)
            load += w[i]
            while load > C:
                load -= w[low]
                low += 1
            while big[0] < low:
                big.popleft()
            value = best[low] + 2 * p[big[0]]
            while heap:
                other, j, k = heap[0]
                if j < low or gone[k]:
                    heappop(heap)
                else:
                    if other < value:
                        value = other
                    break
            best[i + 1] = value
        return best[n]

    low, high = max(w), sum(w)
    if 2 * max(p) > T:
        return -1
    while low < high:
        mid = (low + high) // 2
        need = least_time(mid)
        if need <= T:  # viz: test
            high = mid
        else:
            low = mid + 1
    return low


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    print(smallest_cart(data[0], data[1], data[2::2], data[3::2]))


main()
