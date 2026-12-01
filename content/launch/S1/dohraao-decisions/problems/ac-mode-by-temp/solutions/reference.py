import sys


def main():
    data = sys.stdin.read().split()
    t = int(data[0])                 # viz: read
    if t < 18:                       # viz: cold
        ans = "COLD"
    elif t <= 26:                    # viz: pleasant
        ans = "PLEASANT"
    else:
        ans = "HOT"
    print(ans)                       # viz: print


main()
