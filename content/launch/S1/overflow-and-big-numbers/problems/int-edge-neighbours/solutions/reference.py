import sys


def main():
    data = sys.stdin.read().split()
    x = int(data[0])            # viz: read
    left = x - 1                # viz: left
    right = x + 1               # viz: right
    print(f"{left} {right}")    # viz: print


main()
