import sys


def main():
    data = sys.stdin.read().split()
    m = int(data[0])                        # viz: read
    shifted = m + 30                        # viz: shift
    h = shifted // 60                       # viz: divide
    print(h)                                # viz: print


main()
