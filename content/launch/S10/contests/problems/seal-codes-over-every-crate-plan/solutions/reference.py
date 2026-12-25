import sys


def seal_plans(n, K, a):
    # a is a list of n grades. Return the number of plans modulo 998244353.
    mod = 998244353
    ways = [1] + [0] * n
    prefix = [0, 1] + [0] * n
    top = [0] * (n + 1)
    lo = [0] * (n + 1)
    hi = [0] * (n + 1)
    front = back = 0
    total = 0
    for i in range(1, n + 1):
        grade = a[i - 1]
        start = i - 1
        while back > front and top[back - 1] <= grade:
            back -= 1
            start = lo[back]
            total -= top[back] * (prefix[hi[back] + 1] - prefix[lo[back]])
        top[back], lo[back], hi[back] = grade, start, i - 1
        total += grade * (prefix[i] - prefix[start])  # viz: push
        back += 1
        gone = i - K - 1
        if gone >= 0:
            total -= top[front] * ways[gone]  # viz: drop
            lo[front] += 1
            if lo[front] > hi[front]:
                front += 1
        total %= mod
        ways[i] = total
        prefix[i + 1] = (prefix[i] + total) % mod
    return ways[n]


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, K = data[0], data[1]
    print(seal_plans(n, K, data[2:]))


main()
