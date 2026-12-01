import sys

out = []


def main():
    data = sys.stdin.buffer.read().split()
    n, q = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:2 + n]]
    # pre[i] = rain of days 1..i, wet[i] = wet days among days 1..i; pre[0] = wet[0] = 0.
    pre = [0] * (n + 1)
    wet = [0] * (n + 1)
    for i in range(1, n + 1):
        pre[i] = pre[i - 1] + a[i - 1]
        wet[i] = wet[i - 1] + (1 if a[i - 1] > 0 else 0)                       # viz: build
    pos = 2 + n
    for _ in range(q):
        l, r = int(data[pos]), int(data[pos + 1])
        pos += 2
        total = pre[r] - pre[l - 1]
        days = wet[r] - wet[l - 1]
        avg = total // days if days > 0 else 0
        out.append(f"{total} {avg}")                                           # viz: answer
    sys.stdout.write("\n".join(out) + "\n")


main()
