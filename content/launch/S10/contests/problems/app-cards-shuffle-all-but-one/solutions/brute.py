import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k, T = data[0], data[1], data[2]
    p = data[3:3 + n]
    rest = data[3 + n:]
    now = rest[0::2]
    want = rest[1::2]
    for t in range(min(T, 5000) + 1):
        good = 0
        for j in range(k):
            if now[j] == want[j]:
                good += 1
        if good >= k - 1:
            print(t)
            return
        now = [p[x - 1] for x in now]
    print(-1)


main()
