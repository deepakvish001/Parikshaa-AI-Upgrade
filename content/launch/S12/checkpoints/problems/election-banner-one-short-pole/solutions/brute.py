import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    h = [int(x) for x in data[1:]]
    best = 0
    for left in range(n):
        low = [h[left]]
        for right in range(left + 1, n):
            low = sorted(low + [h[right]])[:2]
            best = max(best, low[1] * (right - left + 1))
    print(best)


main()
