import sys


def main():
    data = sys.stdin.read().split()
    n, d = int(data[0]), int(data[1])
    s = [int(x) for x in data[2:]]
    best = 0
    for mask in range(1 << n):
        chosen = [s[i] for i in range(n) if mask >> i & 1]
        if all(x == y or abs(x - y) > d for x in chosen for y in chosen):
            best = max(best, sum(chosen))
    print(best)


main()
