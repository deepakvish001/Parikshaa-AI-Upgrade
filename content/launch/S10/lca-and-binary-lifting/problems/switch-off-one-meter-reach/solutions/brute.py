import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    parent = [0, 0] + data[2:n + 1]

    def distance(a, b):
        steps = 0
        while a != b:
            if a > b:
                a = parent[a]
            else:
                b = parent[b]
            steps += 1
        return steps

    at = n + 1
    for _ in range(q):
        l, r = data[at], data[at + 1]
        at += 2
        best = n
        for off in range(l, r + 1):
            spread = 0
            for a in range(l, r + 1):
                for b in range(a + 1, r + 1):
                    if a != off and b != off:
                        spread = max(spread, distance(a, b))
            best = min(best, spread)
        print(best)


main()
