import sys

out = []


def main():
    data = sys.stdin.buffer.read().split()
    n, k = int(data[0]), int(data[1])
    a = list(map(int, data[2:2 + n]))
    seen = {0: 1}   # viz: start
    pre = 0         # the total of days 1..r so far
    ans = 0
    for r in range(n):
        x = a[r]
        pre += x
        ans += seen.get(pre - k, 0)   # viz: look
        seen[pre] = seen.get(pre, 0) + 1   # viz: add
    out.append(str(ans))
    sys.stdout.write(out[0] + "\n")


main()
