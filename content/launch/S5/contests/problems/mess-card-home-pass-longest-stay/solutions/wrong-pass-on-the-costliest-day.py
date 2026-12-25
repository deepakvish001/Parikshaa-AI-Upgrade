def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, budget = data[:3]
    c = data[3:]
    before = [0]
    for v in c:
        before.append(before[-1] + v)
    big = deque()
    left = best = first = 0
    for right in range(n):
        while big and c[big[-1]] < c[right]:
            big.pop()
        big.append(right)
        while True:
            while big and big[0] < left:
                big.popleft()
            if right - left + 1 <= m:
                break
            s = max(left, min(big[0], right - m + 1))
            if before[right + 1] - before[left] - (before[s + m] - before[s]) <= budget:
                break
            left += 1
        if right - left + 1 > best:
            best, first = right - left + 1, left + 1
    print(best, first)


import sys
from collections import deque

main()
