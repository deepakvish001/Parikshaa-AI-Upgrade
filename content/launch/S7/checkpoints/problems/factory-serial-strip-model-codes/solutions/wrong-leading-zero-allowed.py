import sys


def count_readings(top, s):
    three, two, one = 0, 0, 1
    for i in range(len(s)):
        now = 0
        for size, before in ((1, one), (2, two), (3, three)):
            start = i + 1 - size
            if start >= 0 and int(s[start:i + 1]) > 0 and int(s[start:i + 1]) <= top:
                now += before
        three, two, one = two, one, now % 1000000007  # viz: digit
    return one


def main():
    data = sys.stdin.read().split()
    print(count_readings(int(data[0]), data[1]))


main()
