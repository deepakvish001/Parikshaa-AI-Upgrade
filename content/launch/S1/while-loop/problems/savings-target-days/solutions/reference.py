import sys


def main():
    data = sys.stdin.read().split()
    s, d, t = (int(v) for v in data[:3])    # viz: read
    money = s
    days = 0
    while money < t:
        money += d
        days += 1                           # viz: save
    print(days)                             # viz: print


main()
