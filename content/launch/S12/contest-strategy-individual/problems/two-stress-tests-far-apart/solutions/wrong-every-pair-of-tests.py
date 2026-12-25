import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, total, gap = data[:3]
    entries = list(zip(data[3::2], data[4::2]))
    best = 0
    for x in range(1, total):
        for y in range(x + gap, total):
            broken = sum(1 for a, b in entries if (x > a and total - x > b) or (y > a and total - y > b))
            best = max(best, broken)
    print(best)


main()
