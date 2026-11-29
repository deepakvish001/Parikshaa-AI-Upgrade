import sys


def main():
    data = sys.stdin.read().split()
    days = int(data[0])           # viz: read
    per_day = 86400               # viz: perday
    seconds = days * per_day      # viz: multiply
    print(seconds)                # viz: print


main()
