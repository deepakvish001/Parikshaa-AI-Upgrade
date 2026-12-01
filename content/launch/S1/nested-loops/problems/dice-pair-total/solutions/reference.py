import sys


def main():
    data = sys.stdin.read().split()
    a = int(data[0])
    b = int(data[1])
    s = int(data[2])                         # viz: read
    count = 0
    for x in range(1, a + 1):
        for y in range(1, b + 1):
            if x + y == s:
                count += 1                   # viz: found
    print(count)                             # viz: print


main()
