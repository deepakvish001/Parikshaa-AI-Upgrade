import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    to = [0] + data[1:]
    count, longest = 0, 0
    for start in range(1, n + 1):
        at, steps = start, 0
        while to[at] != 0 and steps <= n:
            at = to[at]
            steps += 1
        if to[at] == 0:
            count += 1
            longest = max(longest, steps)
    print(count, longest)


main()
