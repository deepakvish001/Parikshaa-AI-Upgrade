import sys


def main():
    data = sys.stdin.read().split()
    c = data[0]                                          # viz: read
    if c == "I":                                         # viz: pick
        ans = "1"
    elif c == "V":
        ans = "5"
    elif c == "X":
        ans = "10"
    elif c == "L":
        ans = "50"
    elif c == "C":
        ans = "100"
    elif c == "D":
        ans = "500"
    elif c == "M":
        ans = "1000"
    else:
        ans = "INVALID"
    print(ans)                                           # viz: print


main()
