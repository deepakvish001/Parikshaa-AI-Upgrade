import sys


def main():
    data = sys.stdin.buffer.read().split()
    s = data[0].decode()
    p = data[1].decode()
    r = int(data[2])
    e = [int(x) for x in data[3:3 + r]]   # e[t]: the position (1-based) erased by wipe t + 1
    # TODO: print the largest k such that p can still be read after the first k wipes, or -1
    print(0)


main()
