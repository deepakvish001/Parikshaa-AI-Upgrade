import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    q = data[1]
    res = [data[3 + 2 * i] for i in range(q)]
    print(sum(r for r in res if r > 0), res.count(-1), len(res), res.count(0), res.count(4) + res.count(6))


main()
