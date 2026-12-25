import sys


def count_settled(n, W, d):
    # d is the list of commands. Return the number of settled blocks.
    walk = [0] * (n + 1)
    for i in range(n):
        walk[i + 1] = walk[i] + d[i]
    high = deque([0])
    low = deque([0])
    left = 0
    answer = 0
    for r in range(1, n + 1):
        x = walk[r]
        while high and walk[high[-1]] <= x:
            high.pop()
        high.append(r)
        while low and walk[low[-1]] >= x:
            low.pop()
        low.append(r)
        while walk[high[0]] - walk[low[0]] >= W:
            left += 1  # viz: shrink
            if high[0] < left:
                high.popleft()
            if low[0] < left:
                low.popleft()
        answer += left  # viz: add
    return answer


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    print(count_settled(data[0], data[1], data[2:]))


from collections import deque
main()
