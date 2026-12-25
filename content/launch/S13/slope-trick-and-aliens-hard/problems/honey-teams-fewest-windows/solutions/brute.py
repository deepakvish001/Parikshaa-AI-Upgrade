import sys


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, width, need = data[:3]
    kilos = data[3:]
    pre = [0]
    for x in kilos:
        pre.append(pre[-1] + x)
    before = [0] * (n + 1)
    for teams in range(1, n // width + 1):
        now = [-1] * (n + 1)
        for i in range(teams * width, n + 1):
            now[i] = max(now[i - 1], before[i - width] + pre[i] - pre[i - width])
        if now[n] >= need:
            print(teams)
            return
        before = now
    print(-1)


main()
