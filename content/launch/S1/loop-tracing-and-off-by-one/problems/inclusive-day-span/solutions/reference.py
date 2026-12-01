import sys


def main():
    data = sys.stdin.read().split()
    d1 = int(data[0])
    d2 = int(data[1])                   # viz: read
    count = 0
    if d2 >= d1:
        for d in range(d1, d2 + 1):     # d1, d1 + 1, ..., d2: both ends
            count = count + 1           # viz: tick
    else:
        for d in range(d1, 366):        # d1 up to 365, the last day of the year
            count = count + 1
        for d in range(1, d2 + 1):      # then day 1 up to d2 in the new year
            count = count + 1
    print(count)                        # viz: show


main()
