import sys


def main():
    data = sys.stdin.read().split()
    a, b = data[0], data[1]                                                           # viz: read
    if a == b:                                                                        # viz: same
        ans = "DRAW"
    elif (a == "R" and b == "S") or (a == "P" and b == "R") or (a == "S" and b == "P"):  # viz: first
        ans = "FIRST"
    else:
        ans = "SECOND"                                                                # viz: second
    print(ans)                                                                        # viz: print


main()
