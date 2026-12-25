import sys


def main():
    data = sys.stdin.read().split()
    p, a, b, x, T, k = map(int, data[:6])
    watched = set(map(int, data[6:6 + k]))
    seen, path = {}, []
    while len(path) < T and x not in seen:
        seen[x] = len(path)
        path.append(x)
        x = (a * x + b) % p
    alerts = 0
    for i, v in enumerate(path):
        if v in watched:
            if len(path) == T or i < seen[x]:
                alerts += 1
            else:
                alerts += (T - 1 - i) // (len(path) - seen[x]) + 1
    print(alerts)


main()
