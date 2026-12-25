import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    x = data[1]
    fewest = [0] + [10**9] * x
    for v in data[2:]:
        for s in range(v, x + 1):
            fewest[s] = min(fewest[s], fewest[s - v] + 1)
    print(fewest[x] if fewest[x] < 10**9 else -1)


main()
