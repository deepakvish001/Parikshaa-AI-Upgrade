import sys


def main():
    data = sys.stdin.read().split()
    a, b, k = int(data[0]), int(data[1]), int(data[2])     # viz: read
    count = 0
    last = 0
    i = a                                                  # the for loop, written as a while
    while i < b:
        count = count + 1
        last = i                                           # viz: body
        i = i + k
    if count == 0:
        print(0, "NONE")
    else:
        print(count, last)                                 # viz: print


main()
