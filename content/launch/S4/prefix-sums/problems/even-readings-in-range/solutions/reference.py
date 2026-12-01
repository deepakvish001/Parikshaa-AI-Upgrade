import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, q = int(data[0]), int(data[1])
    # a[1..n] are the hours; a[0] is unused, so hour i is a[i].
    a = [0] + [int(x) for x in data[2:2 + n]]
    # ev[i] = 1 if reading i is even, else 0. In Python, -7 % 2 is 1, but the test
    # "x % 2 == 0" is right in every language, for negative numbers too.
    ev = [0] * (n + 1)
    # pre[i] = how many of the readings 1..i are even; pre[0] = 0.
    pre = [0] * (n + 1)
    for i in range(1, n + 1):
        ev[i] = 1 if a[i] % 2 == 0 else 0
        pre[i] = pre[i - 1] + ev[i]   # viz: build
    out = []
    pos = 2 + n
    for _ in range(q):
        l, r = int(data[pos]), int(data[pos + 1])
        pos += 2
        cnt = pre[r] - pre[l - 1]
        out.append(cnt)   # viz: answer
    sys.stdout.write("\n".join(map(str, out)) + "\n")


main()
