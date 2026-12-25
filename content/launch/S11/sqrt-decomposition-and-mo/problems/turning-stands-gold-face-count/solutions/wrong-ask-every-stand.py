import sys


def main():
    data = iter(map(int, sys.stdin.read().split()))
    stands, live = [], {}
    for _ in range(next(data)):
        kind = next(data)
        if kind == 1:
            stands.append((next(data), next(data), next(data)))
            live[len(stands)] = stands[-1]
        elif kind == 2:
            del live[next(data)]
        else:
            t = next(data)
            print(sum(1 for p, s, d in live.values() if s <= t % p < s + d))


main()
