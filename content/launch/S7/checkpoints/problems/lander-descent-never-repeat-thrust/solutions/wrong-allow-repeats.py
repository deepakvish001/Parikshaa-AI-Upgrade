import sys


def count_descents(n):
    mod = 1000000007
    one = [0] * (n + 1)
    two = [0] * (n + 1)
    three = [0] * (n + 1)
    for h in range(1, n + 1):
        one[h] = 1 if h == 1 else (one[h - 1] + two[h - 1] + three[h - 1]) % mod
        if h >= 2:
            two[h] = 1 if h == 2 else (one[h - 2] + three[h - 2]) % mod
        if h >= 3:
            three[h] = 1 if h == 3 else (one[h - 3] + two[h - 3]) % mod
        total = (one[h] + two[h] + three[h]) % mod  # viz: height
    return total


def main():
    print(count_descents(int(sys.stdin.read())))


main()
