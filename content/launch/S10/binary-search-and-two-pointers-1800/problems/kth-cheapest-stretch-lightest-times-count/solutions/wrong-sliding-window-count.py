import sys


def kth_charge(n, k, w):
    before = [-1] * n
    after = [n] * n
    stack = []
    for i in range(n):
        while stack and w[stack[-1]] >= w[i]:
            after[stack.pop()] = i
        before[i] = stack[-1] if stack else -1
        stack.append(i)
    owners = [(w[i], i - before[i], after[i] - i, (i - before[i]) * (after[i] - i), after[i] - before[i] - 1) for i in range(n)]

    def jobs(x):
        count = 0
        for weight, a, b, every, longest in owners:
            most = x // weight
            if most >= longest:
                count += every
            elif most:
                count += most * (most + 1) >> 1
                if most > a:
                    count -= (most - a) * (most - a + 1) >> 1
                if most > b:
                    count -= (most - b) * (most - b + 1) >> 1
        return count

    def jobs(x):
        from collections import deque
        small, left, count = deque(), 0, 0
        for right in range(n):
            while small and w[small[-1]] >= w[right]:
                small.pop()
            small.append(right)
            while left <= right and w[small[0]] * (right - left + 1) > x:
                left += 1
                if small and small[0] < left:
                    small.popleft()
            count += right - left + 1
        return count

    low, high = 1, max(w[i] * (after[i] - before[i] - 1) for i in range(n))
    while low < high:
        mid = (low + high) // 2
        found = jobs(mid)
        if found >= k:  # viz: test
            high = mid
        else:
            low = mid + 1
    return low


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    print(kth_charge(data[0], data[1], data[2:]))


main()
