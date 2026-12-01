import sys


def main():
    data = sys.stdin.read().split()
    a, b, k = int(data[0]), int(data[1]), int(data[2])   # viz: read
    count = 0                                            # viz: start
    for i in range(a, b + 1):
        if i % k == 0:
            count += 1                                   # viz: hit
    print(count)                                         # viz: print


main()
