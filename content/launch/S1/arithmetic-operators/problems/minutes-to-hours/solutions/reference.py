import sys


def main():
    t = int(sys.stdin.read().split()[0])   # viz: read
    h = t // 60                            # viz: hours
    m = t % 60                             # viz: minutes
    print(h, m)                            # viz: print


main()
