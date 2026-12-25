import sys
from collections import deque


def sum_best_tags(s, k):
    mod = 1000000007
    n = len(s)
    digit = [int(c) for c in s]
    power = [1] * (n + 1)
    for i in range(1, n + 1):
        power[i] = power[i - 1] * 10 % mod
    suffix = [0] * (n + 1)
    for i in range(n - 1, -1, -1):
        suffix[i] = (digit[i] * power[n - 1 - i] + suffix[i + 1]) % mod
    tenth = pow(10, mod - 2, mod)
    start = n - k
    run = deque([digit[start]])
    value = digit[start]
    tail = start + 1
    total = 0
    for i in range(start, -1, -1):
        d = digit[i]
        if i < start and d >= run[0]:
            value = (value + d * power[len(run)]) % mod
            run.appendleft(d)
            value = (value - run.pop()) * tenth % mod
        while tail < n and digit[tail] <= run[-1]:
            run.append(digit[tail])
            value = (value * 10 + digit[tail]) % mod
            tail += 1
        total += value * power[n - tail] + suffix[tail]  # viz: start
    return total % mod


def main():
    data = sys.stdin.read().split()
    print(sum_best_tags(data[2], int(data[1])))


main()
