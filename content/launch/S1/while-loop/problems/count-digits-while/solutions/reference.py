import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])            # viz: read
    count = 0
    if n == 0:
        count = 1               # 0 is written with 1 digit, but the loop below would not run for it
    while n > 0:
        n = n // 10             # viz: cut
        count = count + 1       # viz: count
    print(count)                # viz: print


main()
