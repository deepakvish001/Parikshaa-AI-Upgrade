import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, cap = data[0], data[1]
    aboard = []
    off = set()
    for i in range(1, n + 1):
        w, d = data[2 * i], data[2 * i + 1]
        aboard = [p for p in aboard if p[0] != i]
        aboard.append((d, i, w))
        while sum(p[2] for p in aboard) > cap:
            worst = max(aboard)
            aboard.remove(worst)
            off.add(worst[1])
    arrived = [data[2 * i] for i in range(1, n + 1) if i not in off]
    print(len(arrived), sum(arrived))


main()
