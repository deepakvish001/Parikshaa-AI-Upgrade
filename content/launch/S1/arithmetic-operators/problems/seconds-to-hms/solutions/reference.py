import sys


def main():
    data = sys.stdin.read().split()
    s = int(data[0])                # viz: read
    h = s // 3600                   # viz: hours
    m = s % 3600 // 60              # viz: minutes
    sec = s % 60                    # viz: seconds
    print(h, m, sec)                # viz: print


main()
