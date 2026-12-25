import sys


def main():
    data = sys.stdin.read().split()
    p, k, b = int(data[0]), int(data[1]), int(data[2])
    a = [int(v) for v in data[3:]]
    now = 1
    for t in range(k * p + 1):
        if now == b:
            print(t)
            return
        now = now * a[t % k] % p
    print(-1)


main()
