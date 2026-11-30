import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])                 # viz: read
    total = 0
    count = 0
    for i in range(n):
        x = int(data[1 + i])         # viz: take
        if x < 0:
            continue                 # viz: skip
        total += x
        count += 1                   # viz: add
    print(total, count)              # viz: print


main()
