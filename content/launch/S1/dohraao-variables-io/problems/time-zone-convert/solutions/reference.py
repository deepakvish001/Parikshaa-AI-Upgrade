import sys


def main():
    data = sys.stdin.read().split()
    hh, mm, d = int(data[0]), int(data[1]), int(data[2])   # viz: read
    x = hh * 60 + mm + d                                    # viz: total
    y = ((x % 1440) + 1440) % 1440                          # viz: wrap
    nh = y // 60
    nm = y % 60                                             # viz: split
    print(f"{nh:02d}:{nm:02d}")                             # viz: print


main()
