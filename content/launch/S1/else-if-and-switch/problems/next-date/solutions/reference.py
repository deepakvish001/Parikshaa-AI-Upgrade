import sys


def main():
    data = sys.stdin.read().split()
    d, m, y = int(data[0]), int(data[1]), int(data[2])                # viz: read
    leap = (y % 4 == 0 and y % 100 != 0) or y % 400 == 0               # viz: leap
    # Python has no switch, so the grouped cases become "m in (...)" rungs
    if m in (1, 3, 5, 7, 8, 10, 12):
        max_day = 31                                                   # viz: len
    elif m in (4, 6, 9, 11):
        max_day = 30
    else:
        max_day = 29 if leap else 28
    if d < max_day:
        d = d + 1
    else:
        d = 1
        if m == 12:
            m = 1
            y = y + 1                                                  # viz: roll
        else:
            m = m + 1
    print(d, m, y)                                                     # viz: print


main()
