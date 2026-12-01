import sys


def main():
    data = sys.stdin.read().split()
    r1, r2, r3, r4 = int(data[0]), int(data[1]), int(data[2]), int(data[3])   # viz: read
    line = str(r1) + ", " + str(r2) + ", " + str(r3) + ", " + str(r4)          # viz: build
    print(line)                                                                # viz: print


main()
