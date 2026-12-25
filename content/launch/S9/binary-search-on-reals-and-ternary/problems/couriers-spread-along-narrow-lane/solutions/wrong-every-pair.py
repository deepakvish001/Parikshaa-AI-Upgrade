import sys


def main():
    n, gap, *v = map(int, sys.stdin.read().split())
    pos, speed = v[:n], v[n:]
    best = 0.0
    for i in range(n):
        for j in range(i + 1, n):
            best = max(best, ((j - i) * gap - (pos[j] - pos[i])) / (speed[i] + speed[j]))
    print("%.9f" % best)


main()
