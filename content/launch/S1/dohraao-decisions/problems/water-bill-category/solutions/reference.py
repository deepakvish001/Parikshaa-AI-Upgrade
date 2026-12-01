import sys


def main():
    data = sys.stdin.read().split()
    u = int(data[0])                 # viz: read
    if u > 50:                       # viz: very
        ans = "VERY HIGH"
    elif u > 25:                     # viz: high
        ans = "HIGH"
    elif u > 10:
        ans = "MEDIUM"
    else:
        ans = "LOW"
    print(ans)                       # viz: print


main()
