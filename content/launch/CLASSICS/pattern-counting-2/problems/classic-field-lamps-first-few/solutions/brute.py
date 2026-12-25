import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    on = [False] * (n + 1)
    neat = 0
    for k in range(1, n + 1):
        on[int(data[k])] = True
        lamp = 1
        while lamp <= k and on[lamp]:
            lamp += 1
        if lamp > k:
            neat += 1
    print(neat)


main()
