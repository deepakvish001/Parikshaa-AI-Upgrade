import sys

MOD = 1000000007


def main():
    data = sys.stdin.buffer.read().split()
    n, q = int(data[0]), int(data[1])
    a = [0] + [int(x) for x in data[2:2 + n]]   # a[1..n]; a[0] is not a farmer
    # pre[i] = (a[1] + ... + a[i]) mod MOD
    pre = [0] * (n + 1)
    for i in range(1, n + 1):
        pre[i] = (pre[i - 1] + a[i]) % MOD   # viz: pre
    out = []
    pos = 2 + n
    for _ in range(q):
        l, r = int(data[pos]), int(data[pos + 1])
        pos += 2
        length = r - l + 1
        diff = (pre[r] - pre[l - 1]) % MOD   # Python's % is never negative
        # the inverse of length by Fermat: length^(MOD - 2)
        ans = diff * pow(length, MOD - 2, MOD) % MOD   # viz: query
        out.append(ans)
    sys.stdout.write("\n".join(map(str, out)) + "\n")


main()
