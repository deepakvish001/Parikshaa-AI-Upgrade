import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, q = int(data[0]), int(data[1])
    # a[1..n] are the days; a[0] is unused, so day i is a[i].
    a = [0] + [int(x) for x in data[2:2 + n]]
    # pre[i] = litres of days 1..i; pre[0] = 0 is the total of no days.
    pre = [0] * (n + 1)
    for i in range(1, n + 1):
        pre[i] = pre[i - 1] + a[i]   # viz: build
    out = []
    pos = 2 + n
    for _ in range(q):
        l, r = int(data[pos]), int(data[pos + 1])
        pos += 2
        total = pre[r] - pre[l - 1]
        out.append(total)   # viz: answer
    sys.stdout.write("\n".join(map(str, out)) + "\n")


main()
