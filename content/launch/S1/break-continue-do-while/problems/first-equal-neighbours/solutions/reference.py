import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    prev = int(data[1])                      # viz: read
    ans = -1
    for i in range(2, n + 1):
        x = int(data[i])
        if x == prev:                        # viz: test
            ans = i                          # viz: found
            break
        prev = x                             # viz: next
    print(ans if ans != -1 else "NONE")      # viz: print


main()
