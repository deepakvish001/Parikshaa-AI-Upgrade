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
        skipped = False
        while True:
            if x not in seen:
                seen.add(x)
                energy += b[x]
            elif not skipped:
                skipped = True
                y, lap, length = to[x], w[x], 1
                while y != x:
                    lap += w[y]
                    length += 1
                    y = to[y]
                steps += energy // lap * length
                energy %= lap
            if energy < w[x]:
                break
            energy -= w[x]
            x = to[x]
            steps += 1
        print(steps, x)


main()
