import sys


def main():
    data = sys.stdin.read().split()
    red, blue = data[0], data[1]        # viz: read
    temp = red                          # viz: keep
    red = blue                          # viz: move
    blue = temp                         # viz: back
    print("Red: " + red)
    print("Blue: " + blue)              # viz: print


main()
