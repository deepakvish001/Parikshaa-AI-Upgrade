import sys


def serve(k, customers):
    free = [0] * k
    result = []
    for a, d in customers:
        best = free.index(min(free))
        end = max(free[best], a) + d
        free[best] = end
        result.append((best + 1, end))
    return result


data = iter(map(int, sys.stdin.read().split()))
k, n = next(data), next(data)
customers = [(next(data), next(data)) for _ in range(n)]
for counter, end in serve(k, customers):
    print(counter, end)
