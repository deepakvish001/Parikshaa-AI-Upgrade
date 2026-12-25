import sys


def code_total(n, digit, left, right):
    # Arrays are indexed by bin, 1..n; bin 1 is the top. Return the sum modulo 1000000007.
    mod = 1000000007
    total = 0
    stack = [(1, 0)]
    while stack:
        node, before = stack.pop()
        value = (before * 10 + digit[node]) % mod  # viz: visit
        if not left[node] and not right[node]:
            total = (total + value) % mod  # viz: end
        if right[node]:
            stack.append((right[node], value))
        if left[node]:
            stack.append((left[node], value))
    return total


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    digit = [0] + [int(x) for x in data[1:n + 1]]
    left = [0] + [int(x) for x in data[n + 1::2]]
    right = [0] + [int(x) for x in data[n + 2::2]]
    print(code_total(n, digit, left, right))


main()
