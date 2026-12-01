import sys


def main():
    data = sys.stdin.read().split()
    d, h = int(data[0]), int(data[1])     # viz: read
    if d == 6 or d == 7 or h == 1:        # viz: check
        word = "OFF"                      # viz: off
    else:
        word = "WORK"
    print(word)                           # viz: print


main()
