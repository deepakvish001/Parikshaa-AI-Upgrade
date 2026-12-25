import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    up = [0, 0] + data[2:n + 1]
    used = [False] * (n + 1)
    deepest = 0
    for h in data[n + 1:]:
        steps = 0
        while h != 1:
            used[h] = True
            h = up[h]
            steps += 1
        deepest = max(deepest, steps)
    print(2 * sum(used) - deepest)


main()
