import sys

MOD = 10**9 + 7


# Wrong: both sides stop only at a strictly bigger (smaller) value. A stretch with two equal
# maximums is then counted for both of them, and the same for equal minimums.
def owned_sum(a, bigger):
    n = len(a)
    left = [0] * n
    right = [0] * n
    stack = []
    for i in range(n):
        while stack and (a[stack[-1]] <= a[i] if bigger else a[stack[-1]] >= a[i]):
            stack.pop()
        left[i] = i - (stack[-1] if stack else -1)
        stack.append(i)
    stack = []
    for i in range(n - 1, -1, -1):
        while stack and (a[stack[-1]] <= a[i] if bigger else a[stack[-1]] >= a[i]):
            stack.pop()
        right[i] = (stack[-1] if stack else n) - i
        stack.append(i)
    return sum(a[i] * left[i] * right[i] for i in range(n))


data = sys.stdin.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + n]]
print((owned_sum(a, True) - owned_sum(a, False)) % MOD)
