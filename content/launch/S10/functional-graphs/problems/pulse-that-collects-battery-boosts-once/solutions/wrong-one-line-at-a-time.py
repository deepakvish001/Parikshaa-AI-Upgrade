import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    to = [0] + data[2:n + 2]
    w = [0] + data[n + 2:2 * n + 2]
    b = [0] + data[2 * n + 2:3 * n + 2]
    at = 3 * n + 2
    for _ in range(q):
        x, energy = data[at], data[at + 1]
        at += 2
        seen = set()
        steps = 0
        while True:
            if x not in seen:
                seen.add(x)
                energy += b[x]
            if energy < w[x]:
                break
            energy -= w[x]
            x = to[x]
            steps += 1
        print(steps, x)


main()
