import sys


def main():
    data = sys.stdin.read().split()
    s, b = int(data[0]), int(data[1])     # viz: read
    lifted = s + b - 1                    # viz: lift
    buses = lifted // b                   # viz: divide
    print(buses)                          # viz: print


main()
