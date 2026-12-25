import sys


def main():
    import heapq
    data = list(map(int, sys.stdin.read().split()))
    n, U, D = data[:3]
    a = data[3:]
    low, high, error = [-a[0]], [a[0]], 0
    for x in a[1:]:
        low = [v + D for v in low]
        high = [v + U for v in high]
        left, right = -low[0], high[0]
        if x < left:
            error += left - x
            heapq.heappush(low, -x)
            heapq.heappush(high, -heapq.heappushpop(low, -x))
        elif x > right:
            error += x - right
            heapq.heappush(high, x)
            heapq.heappush(low, -heapq.heappushpop(high, x))
        else:
            heapq.heappush(low, -x)
            heapq.heappush(high, x)
    print(error)


main()
