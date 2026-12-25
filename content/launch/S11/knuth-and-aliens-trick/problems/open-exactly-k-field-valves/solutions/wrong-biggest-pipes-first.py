import sys


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    cap = [int(v) for v in data[2 : 2 + n]]
    rest = data[2 + n :]
    pipes = sorted((int(rest[2 * t + 1]), int(rest[2 * t]) - 1, t + 1) for t in range(n - 1))
    total = opened = 0
    for gain, a, b in reversed(pipes):
        if opened < k and cap[a] and cap[b]:
            cap[a] -= 1
            cap[b] -= 1
            total += gain
            opened += 1
    print(total if opened == k else -1)


main()
