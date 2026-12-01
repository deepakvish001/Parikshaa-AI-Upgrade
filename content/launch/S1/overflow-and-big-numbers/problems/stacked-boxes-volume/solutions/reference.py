import sys


def main():
    data = sys.stdin.read().split()
    l, w, h = int(data[0]), int(data[1]), int(data[2])   # viz: read
    base = l * w                                        # viz: base
    vol = base * h                                      # viz: volume
    print(vol)                                          # viz: print


main()
