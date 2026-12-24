import sys


def count_readings(s, lo, hi):
    n = len(s)
    ways = [1] + [0] * n
    for i in range(1, n + 1):
        value, power, total = 0, 1, 0
        for j in range(i - 1, max(-1, i - 11), -1):
            value += int(s[j]) * power
            power *= 10
            if s[j] != "0" and lo <= value <= hi:
                total += ways[j]
        ways[i] = total % 1000000007  # viz: end
    return ways[n]


def main():
    data = sys.stdin.read().split()
    print(count_readings(data[2], int(data[0]), int(data[1])))


main()
