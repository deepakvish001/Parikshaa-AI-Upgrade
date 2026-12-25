import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q, g, length = data[:4]
    pos = data[4:4 + n]
    done = [0] * n
    at = 4 + n
    for _ in range(q):
        kind, i = data[at], data[at + 1] - 1
        at += 2
        if kind == 2:
            print(done[i])
            continue
        x = data[at]
        at += 1
        x = max(x, i * g)
        x = min(x, length - (n - 1 - i) * g)
        old = pos[:]
        pos[i] = x
        for j in range(i + 1, n):
            pos[j] = max(pos[j], pos[j - 1] + g)
        for j in range(i - 1, -1, -1):
            pos[j] = min(pos[j], pos[j + 1] - g)
        for j in range(n):
            done[j] += abs(pos[j] - old[j])


main()
