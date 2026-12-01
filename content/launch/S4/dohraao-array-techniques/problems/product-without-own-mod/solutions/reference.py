import sys

MOD = 10**9 + 7


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]
    ans = [0] * n
    # pre[i] = a[0] * a[1] * ... * a[i - 1] mod MOD: every village to the left of i
    pre = [1] * (n + 1)
    for i in range(n):
        pre[i + 1] = pre[i] * a[i] % MOD   # viz: pre
    # walk from the right; suf = product of every village to the right of i
    suf = 1
    for i in range(n - 1, -1, -1):
        ans[i] = pre[i] * suf % MOD   # viz: ans
        suf = suf * a[i] % MOD
    sys.stdout.write(" ".join(map(str, ans)) + "\n")


main()
