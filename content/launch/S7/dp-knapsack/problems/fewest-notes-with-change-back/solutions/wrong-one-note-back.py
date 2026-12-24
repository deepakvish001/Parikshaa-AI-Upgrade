import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    x = data[1]
    values = data[2:]
    limit = x + max(values)
    fewest = [0] + [10**9] * limit
    for v in values:
        for s in range(v, limit + 1):
            fewest[s] = min(fewest[s], fewest[s - v] + 1)
    answer = fewest[x]
    for v in values:
        answer = min(answer, fewest[x + v] + 1)
    print(answer if answer < 10**9 else -1)


main()
