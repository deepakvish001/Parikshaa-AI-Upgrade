import sys


def main():
    data = sys.stdin.read().split()
    p, a, b, x, T, k = map(int, data[:6])
    watched = set(map(int, data[6:6 + k]))
    alerts = 0
    for _ in range(T):
        if x in watched:
            alerts += 1
        x = (a * x + b) % p
    print(alerts)


main()
