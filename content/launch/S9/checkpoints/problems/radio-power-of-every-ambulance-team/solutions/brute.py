import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    x = [int(v) for v in data[1:1 + n]]
    total = 0
    for mask in range(1, 1 << n):
        team = [x[i] for i in range(n) if mask >> i & 1]
        d = max(team) - min(team)
        total += len(team) * d * d
    print(total % 1000000007)


main()
