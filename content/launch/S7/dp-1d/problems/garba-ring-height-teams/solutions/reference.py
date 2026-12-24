import sys


def least_uneven(h, k):
    n = len(h)
    big = 10**12
    answer = big
    for shift in range(min(k, n)):
        line = h[n - shift:] + h[:n - shift]
        cost = [0] + [big] * n
        for i in range(2, n + 1):
            high = low = line[i - 1]
            best = big
            for j in range(i - 2, max(-1, i - k - 1), -1):
                x = line[j]
                if x > high:
                    high = x
                elif x < low:
                    low = x
                if cost[j] + high - low < best:
                    best = cost[j] + high - low
            cost[i] = best
        answer = min(answer, cost[n])  # viz: start
    return -1 if answer >= big else answer


def main():
    data = sys.stdin.read().split()
    k = int(data[1])
    print(least_uneven([int(x) for x in data[2:]], k))


main()
