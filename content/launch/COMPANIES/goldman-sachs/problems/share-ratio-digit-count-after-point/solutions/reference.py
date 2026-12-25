import sys


def count_digit(p, q, d, k):
    # Count the digit d among the first k digits of p / q after the point.
    first = [-1] * q
    pre = [0]
    r = p % q
    i = 0
    while i < k and first[r] < 0:
        first[r] = i
        digit = r * 10 // q
        pre.append(pre[i] + (digit == d))  # viz: dig
        r = r * 10 % q
        i += 1
    if i == k:
        return pre[i]
    start = first[r]
    full, rest = divmod(k - start, i - start)
    return pre[start] + full * (pre[i] - pre[start]) + pre[start + rest] - pre[start]


def main():
    p, q, d, k = map(int, sys.stdin.read().split())
    print(count_digit(p, q, d, k))


main()
