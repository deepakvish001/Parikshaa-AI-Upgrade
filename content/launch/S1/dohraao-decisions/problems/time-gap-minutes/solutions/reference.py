import sys


def main():
    data = sys.stdin.read().split()
    h1, m1, h2, m2 = int(data[0]), int(data[1]), int(data[2]), int(data[3])   # viz: read
    start = h1 * 60 + m1                                 # viz: start
    end = h2 * 60 + m2                                   # viz: end
    if end <= start:                                     # viz: wrap
        end = end + 1440
    gap = end - start                                    # viz: gap
    print(gap)                                           # viz: print


main()
