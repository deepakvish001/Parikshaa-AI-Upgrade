import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    s = int(data[1])                         # viz: read
    count = 0
    for a in range(1, n + 1):
        for b in range(a + 1, n + 1):
            c = s - a - b
            if c > b and c <= n:
                count += 1                   # viz: count
    print(count)                             # viz: print


main()
