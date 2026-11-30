import sys


def main():
    data = sys.stdin.read().split()
    o, c, t = int(data[0]), int(data[1]), int(data[2])   # viz: read
    day_open = o < c and o <= t and t < c                # viz: day
    night_open = o > c and (t >= o or t < c)             # viz: night
    if day_open or night_open:                           # viz: check
        ans = "OPEN"
    else:
        ans = "CLOSED"
    print(ans)                                           # viz: print


main()
