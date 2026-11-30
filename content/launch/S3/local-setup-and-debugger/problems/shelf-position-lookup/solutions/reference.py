import sys

out = []


def main():
    data = sys.stdin.buffer.read().split()
    n, q = int(data[0]), int(data[1])
    # Both lists are 1-based: a[1..n] are the prices, pre[i] = a[1] + ... + a[i], pre[0] = 0.
    # So both need n + 1 slots. Python integers never overflow, so 2 * 10^14 is no problem.
    a = [0] * (n + 1)
    pre = [0] * (n + 1)
    for i in range(1, n + 1):
        a[i] = int(data[1 + i])
        pre[i] = pre[i - 1] + a[i]                                             # viz: build
    pos = 2 + n
    for _ in range(q):
        if data[pos] == b"1":
            p = int(data[pos + 1])
            pos += 2
            out.append(str(a[p]))                                              # viz: point
        else:
            l, r = int(data[pos + 1]), int(data[pos + 2])
            pos += 3
            out.append(str(pre[r] - pre[l - 1]))                               # viz: range
    sys.stdout.write("\n".join(out) + "\n")


main()
