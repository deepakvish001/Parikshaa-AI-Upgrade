import sys

MOD = 1000000007


def main():
    data = sys.stdin.buffer.read().split()
    n, q = int(data[0]), int(data[1])
    pre = [0] * (n + 1)
    for i in range(n):
        pre[i + 1] = pre[i] + int(data[2 + i])
    out = []
    pos = 2 + n
    for _ in range(q):
        l, r = int(data[pos]), int(data[pos + 1])
        pos += 2
        # Mistake: integer division throws away the fraction part of the share
        out.append((pre[r] - pre[l - 1]) // (r - l + 1) % MOD)
    sys.stdout.write("\n".join(map(str, out)) + "\n")


main()
