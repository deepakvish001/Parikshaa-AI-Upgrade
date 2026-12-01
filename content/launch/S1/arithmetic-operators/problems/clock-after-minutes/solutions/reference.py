import sys


def main():
    data = sys.stdin.read().split()
    h, m, k = int(data[0]), int(data[1]), int(data[2])   # viz: read
    total = h * 60 + m + k                               # viz: total
    nh = total // 60 % 24                                # viz: hour
    nm = total % 60                                      # viz: minute
    print(str(nh) + " " + str(nm))                       # viz: print


main()
