import sys


def count_readings(slip):
    n = len(slip)
    ways = [0] * (n + 1)
    ways[0] = 1
    for i in range(1, n + 1):
        if slip[i - 1] != "0":
            ways[i] = ways[i - 1]
        if i >= 2 and "10" <= slip[i - 2:i] <= "26":
            ways[i] = (ways[i] + ways[i - 2]) % 1000000007
        ways[i] += 0  # viz: digit
    return ways[n]


def main():
    print(count_readings(sys.stdin.read().strip()))


main()
