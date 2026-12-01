import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    k = int(data[1])                         # viz: read
    count = 0
    for i in range(1, n + 1):
        for j in range(i + 1, n + 1):
            if (i + j) % k == 0:
                count += 1                   # viz: found
    print(count)                             # viz: print


main()
