import sys


def count_readings(slip, lo, hi):
    n = len(slip)
    ways = [0] * (n + 1)
    ways[0] = 1
    for i in range(1, n + 1):
        total = 0
        for size in range(1, min(i, 3) + 1):
            if slip[i - size] != "0" and lo <= int(slip[i - size:i]) <= hi:
                total += ways[i - size]
        ways[i] = total % 1000000007  # viz: digit
    return ways[n]


def main():
    lo, hi, slip = sys.stdin.read().split()
    print(count_readings(slip, int(lo), int(hi)))


main()
