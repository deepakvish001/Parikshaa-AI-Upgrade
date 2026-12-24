import sys


def cheapest_drive(fee, k, m):
    n = len(fee)
    big = 10**12
    free = [0] + [big] * n
    used = [big] * (n + 1)
    windows = [(free, k, []), (used, k, []), (free, m, [])]
    heads = [0, 0, 0]
    for i in range(1, n + 1):
        low = [big, big, big]
        for w, (values, width, queue) in enumerate(windows):
            while len(queue) > heads[w] and values[queue[-1]] >= values[i - 1]:
                queue.pop()
            queue.append(i - 1)
            if queue[heads[w]] < i - width:
                heads[w] += 1
            low[w] = values[queue[heads[w]]]
        if fee[i - 1] >= 0:
            free[i] = low[0] + fee[i - 1]
            used[i] = min(low[1], low[2]) + fee[i - 1]  # viz: stop
    result = min(free[n], used[n])
    return -1 if result >= big else result


def main():
    data = sys.stdin.read().split()
    k, m = int(data[1]), int(data[2])
    print(cheapest_drive([int(x) for x in data[3:]], k, m))


main()
