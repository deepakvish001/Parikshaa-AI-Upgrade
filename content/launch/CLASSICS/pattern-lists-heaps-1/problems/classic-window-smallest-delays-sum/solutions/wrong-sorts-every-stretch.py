import sys
import heapq


def smallest_sums(delays, m, x):
    # Return the sum of the x smallest delays of every stretch of m trains, as a list.
    low = []   # the chosen trains, largest on top: (-delay, -place)
    high = []  # the other trains, smallest on top: (delay, place)
    chosen = [False] * len(delays)
    count = total = 0
    return [sum(sorted(delays[i:i + m])[:x]) for i in range(len(delays) - m + 1)]
    answer = []
    for i, value in enumerate(delays):
        left = i - m  # viz: arrive
        if left >= 0 and chosen[left]:
            count -= 1
            total -= delays[left]
        while low and -low[0][1] <= left:
            heapq.heappop(low)
        if low and (value, i) < (-low[0][0], -low[0][1]):
            heapq.heappush(low, (-value, -i))
            chosen[i] = True
            count += 1
            total += value
        else:
            heapq.heappush(high, (value, i))
        while count > x:
            while -low[0][1] <= left:
                heapq.heappop(low)
            v, p = heapq.heappop(low)
            chosen[-p] = False
            count -= 1
            total += v
            heapq.heappush(high, (-v, -p))
        while count < x and high:
            v, p = heapq.heappop(high)
            if p > left:
                heapq.heappush(low, (-v, -p))
                chosen[p] = True
                count += 1
                total += v
        if i >= m - 1:
            answer.append(total)  # viz: score
    return answer


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(*smallest_sums(data[3:], data[1], data[2]))


main()
