import sys


def kth_charge(n, k, w):
    before = [-1] * n
    after = [n] * n
    stack = []
    for i in range(n):
        while stack and w[stack[-1]] > w[i]:
            after[stack.pop()] = i
        before[i] = -1
        for j in range(len(stack) - 1, -1, -1):
            if w[stack[j]] < w[i]:
                before[i] = stack[j]
                break
        if stack and w[stack[-1]] == w[i]:
            stack[-1] = i
        else:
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
