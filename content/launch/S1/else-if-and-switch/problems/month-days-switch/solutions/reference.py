import sys


def main():
    data = sys.stdin.read().split()
    m, y = int(data[0]), int(data[1])                       # viz: read
    leap = (y % 4 == 0 and y % 100 != 0) or y % 400 == 0    # viz: leap
    if m in (1, 3, 5, 7, 8, 10, 12):                         # viz: group
        days = 31
    elif m in (4, 6, 9, 11):
        days = 30
    else:
        days = 29 if leap else 28                            # February
    print(days)                                              # viz: print


main()
