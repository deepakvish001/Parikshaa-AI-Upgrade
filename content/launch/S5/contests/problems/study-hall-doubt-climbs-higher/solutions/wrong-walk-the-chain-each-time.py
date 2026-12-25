import sys


def doubt_solvers(n, m):
    # m[0..n-1] are the marks of seats 1..n. Return a list of n seat numbers.
    def higher(order):
        near = [-1] * n
        stack = []
        for i in order:
            while stack and m[stack[-1]] <= m[i]:
                stack.pop()
            if stack:
                near[i] = stack[-1]
            stack.append(i)
        return near

    left = higher(range(n))
    right = higher(range(n - 1, -1, -1))
    solver = [0] * n
    ask = []
    for i in range(n):
        a, b = left[i], right[i]
        if a < 0 or (b >= 0 and (b - i < i - a or (b - i == i - a and m[b] > m[a]))):
            a = b
        ask.append(a)
    for i in range(n):
        at = i
        while ask[at] >= 0:
            at = ask[at]
        solver[i] = at + 1
    return solver


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    m = [int(x) for x in data[1:]]
    print(*doubt_solvers(n, m))


main()
