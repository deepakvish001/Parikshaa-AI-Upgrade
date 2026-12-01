import sys


def main():
    data = sys.stdin.read().split()
    c = data[0]                 # viz: read
    if c == "R":                # viz: jump
        ans = "STOP"
    elif c == "Y":
        ans = "WAIT"            # viz: pick
    elif c == "G":
        ans = "GO"
    else:
        ans = "INVALID"
    print(ans)                  # viz: print


main()
