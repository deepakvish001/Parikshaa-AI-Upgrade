import sys


def main():
    data = sys.stdin.read().split()
    t = int(data[0])                         # viz: read-t
    pos = 1
    for tc in range(1, t + 1):
        n = int(data[pos])
        p = int(data[pos + 1])               # viz: read-case
        pos += 2
        passed = 0                           # viz: reset
        for i in range(n):
            x = int(data[pos])
            pos += 1
            if x >= p:
                passed += 1                  # viz: count
        print(passed)                        # viz: print


main()
