import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]   # a[0..n-1]: the earning of each day
    NEG = -4 * 10**18                      # smaller than any real total, like LLONG_MIN
    # right[i] = the best block that lies inside days i..n-1 (Kadane run from the right end)
    right = [0] * n
    run = 0                                # best block that starts on day i
    for i in range(n - 1, -1, -1):
        run = a[i] + max(run, 0)           # start fresh on day i, or extend the block that starts on day i + 1
        right[i] = run if i == n - 1 else max(right[i + 1], run)   # viz: right
    # left to right: cur = best block that ends on day i, left_best = best block inside days 0..i
    cur = 0
    left_best = NEG
    ans = NEG
    for i in range(n - 1):                 # the Maths club ends by day i, the Art club starts after it
        cur = a[i] + max(cur, 0)
        left_best = max(left_best, cur)
        ans = max(ans, left_best + right[i + 1])   # viz: split
    sys.stdout.write(str(ans) + "\n")


main()
