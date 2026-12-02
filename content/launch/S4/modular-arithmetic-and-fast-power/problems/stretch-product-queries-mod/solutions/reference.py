import sys

MOD = 1000000007


def main():
    data = sys.stdin.buffer.read().split()
    n, q = int(data[0]), int(data[1])
    a = [0] + [int(x) for x in data[2:2 + n]]   # a[1..n]; a[0] is not a station
    # pre[i] = a[1] * ... * a[i] mod MOD, with pre[0] = 1
    # ipre[i] = the inverse of pre[i], filled after pre
    pre = [1] * (n + 1)
    ipre = [1] * (n + 1)
    for i in range(1, n + 1):
        pre[i] = pre[i - 1] * a[i] % MOD      # viz: prefix
    # 1 Fermat inverse for pre[n], then walk back
    ipre[n] = pow(pre[n], MOD - 2, MOD)
    for i in range(n, 0, -1):
        ipre[i - 1] = ipre[i] * a[i] % MOD    # viz: inv
    out = []
    pos = 2 + n
    for _ in range(q):
        l, r = int(data[pos]), int(data[pos + 1])
        pos += 2
        ans = pre[r] * ipre[l - 1] % MOD
        out.append(ans)                       # viz: query
    sys.stdout.write("\n".join(map(str, out)) + "\n")


main()
