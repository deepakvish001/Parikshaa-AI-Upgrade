import sys

MOD = 10**9 + 7


def total_swing(a):
    # Sum over all stretches a[l..r] of (max - min), modulo 10^9 + 7.
    # = (sum of the maximums of all stretches) - (sum of the minimums of all stretches).
    # Each element adds a[t] * (t - p) * (i - t): it is the max (or min) of every stretch that
    # starts after p and ends before i. Ties: p stops at a strictly bigger (smaller) value, i at
    # an equal or bigger (smaller) one, so a stretch with equal maximums belongs to the last of them.
    n = len(a)
    sum_max = 0
    stack = []  # values strictly fall from bottom to top
    for i in range(n + 1):
        while stack and (i == n or a[stack[-1]] <= a[i]):
            t = stack.pop()
            p = stack[-1] if stack else -1
            sum_max += a[t] * (t - p) * (i - t)  # viz: own_max
        stack.append(i)
    sum_min = 0
    stack = []  # values strictly rise from bottom to top
    for i in range(n + 1):
        while stack and (i == n or a[stack[-1]] >= a[i]):
            t = stack.pop()
            p = stack[-1] if stack else -1
            sum_min += a[t] * (t - p) * (i - t)  # viz: own_min
        stack.append(i)
    # Python integers do not overflow; take the remainder once at the end.
    return (sum_max - sum_min) % MOD


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]
    print(total_swing(a))


main()
