import sys


def main():
    data = sys.stdin.read().split()
    m, y, s = int(data[0]), int(data[1]), int(data[2])   # viz: read
    merit = m >= 85 and y <= 250000                      # viz: merit
    sports = s == 1 and m >= 60                          # viz: sports
    if merit or sports:                                  # viz: check
        ans = "ELIGIBLE"
    else:
        ans = "NOT ELIGIBLE"
    print(ans)                                           # viz: print


main()
