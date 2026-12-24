import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    lanes = [(data[2 + 2 * i], data[3 + 2 * i]) for i in range(m)]
    now = {1}
    for _ in range(n):
        now = {v for u, v in lanes if u in now}
        if not now:
            break
    print("FOREVER" if now else "ENDS")


main()
