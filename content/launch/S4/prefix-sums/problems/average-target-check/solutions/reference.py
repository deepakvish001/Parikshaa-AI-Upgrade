import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, q = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:2 + n]]
    # pre[i] = a[1] + ... + a[i] in 1-based days; pre[0] = 0 stands for "no days".
    pre = [0] * (n + 1)
    out = []
    for i in range(1, n + 1):
        pre[i] = pre[i - 1] + a[i - 1]   # viz: pre
    pos = 2 + n
    for _ in range(q):
        l, r, k = int(data[pos]), int(data[pos + 1]), int(data[pos + 2])
        pos += 3
        total = pre[r] - pre[l - 1]
        # average >= k  <=>  total >= k * length, with no division at all.
        need = k * (r - l + 1)
        out.append("YES" if total >= need else "NO")   # viz: ask
    sys.stdout.write("\n".join(out) + "\n")


main()
