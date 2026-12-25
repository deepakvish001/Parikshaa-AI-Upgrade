import sys


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:]]
    tries = sorted(set(a))
    if n > 400:
        tries = tries[:: max(1, len(tries) // 60)]
    best = min((sorted(v ^ x for v in a)[k - 1], x) for x in tries)
    print(*best)


main()
