import sys


def main():
    data = sys.stdin.read().split()
    a, b, c = int(data[0]), int(data[1]), int(data[2])   # viz: read
    m = a if a > b else b                                # viz: step1
    m = m if m > c else c                                # viz: step2
    print(m)                                             # viz: print


main()
