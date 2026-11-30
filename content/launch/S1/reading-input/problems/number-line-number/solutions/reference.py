import sys


def main():
    r = int(sys.stdin.readline())                    # viz: room
    name = sys.stdin.readline().rstrip("\r\n")       # viz: name
    n = int(sys.stdin.readline())                    # viz: nights
    line = "Room " + str(r) + ": " + name + " for " + str(n) + " nights"   # viz: build
    print(line)                                      # viz: print


main()
