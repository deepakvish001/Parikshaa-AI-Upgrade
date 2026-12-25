import sys
from collections import deque


def cheapest_clearing(n, k, setup, price, gas):
    # gas is indexed 1..n. Return the smallest total cost.
    cost = [0] * (n + 1)
    seen = [0] * k                # the last metre that holds each kind
    recent = list(range(k))       # the kinds, latest seen first
    waits = [deque() for _ in range(k + 1)]
    for i in range(1, n + 1):
        now = gas[i]
        if now:
            fresh = [g for g in recent if now >> g & 1]
            recent = fresh + [g for g in recent if not now >> g & 1]
            for g in fresh:
                seen[g] = i
        best = float("inf")
        before = cost[i - 1]
        for f in range(k + 1):
            rate = price[f]
            wait = waits[f]
            key = before - rate * (i - 1)
            if i == 1 or gas[i] & ~gas[i - 1]:
                while wait and wait[-1][0] >= key:
                    wait.pop()
                wait.append((key, i - 1))
            # after metre `left` at most f kinds appear
            left = seen[recent[f]] if f < k else 0
            while wait and wait[0][1] < left:
                wait.popleft()
            if not wait:
                continue  # metre i alone has more than f kinds
            total = wait[0][0] + rate * i
            if total < best:
                best = total
        cost[i] = best + setup  # viz: close
    return cost[n]


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, k, setup = data[:3]
    price = data[3:k + 4]
    gas = [0] + data[k + 4:]
    print(cheapest_clearing(n, k, setup, price, gas))


main()
