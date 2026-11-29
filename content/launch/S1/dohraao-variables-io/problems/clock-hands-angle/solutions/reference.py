import sys


def main():
    data = sys.stdin.read().split()
    h, m = int(data[0]), int(data[1])                  # viz: read
    hour2 = 60 * (h % 12) + m                          # viz: hour
    minute2 = 12 * m                                   # viz: minute
    x = abs(hour2 - minute2)                           # viz: gap
    angle2 = min(x, 720 - x)                           # viz: smaller
    print(f"{angle2 // 2}.{angle2 % 2 * 5}")           # viz: print


main()
