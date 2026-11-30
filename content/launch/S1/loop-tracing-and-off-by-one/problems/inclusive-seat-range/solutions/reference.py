import sys


def main():
    data = sys.stdin.read().split()
    f = int(data[0])
    l = int(data[1])
    count = 0
    total = 0                            # viz: start
    for i in range(f, l + 1):            # seats f, f + 1, ..., l (both ends included)
        count += 1
        total += i                       # viz: add
    print(count, total)                  # viz: done


main()
