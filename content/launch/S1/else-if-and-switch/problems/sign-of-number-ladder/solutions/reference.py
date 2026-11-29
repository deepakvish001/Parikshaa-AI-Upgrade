import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])            # viz: read
    if n > 0:                   # viz: pos
        ans = "POSITIVE"
    elif n < 0:                 # viz: neg
        ans = "NEGATIVE"        # viz: pick
    else:
        ans = "ZERO"
    print(ans)                  # viz: print


main()
