import sys


def main():
    data = sys.stdin.read().split()
    a, k = int(data[0]), int(data[1])     # viz: read
    left = a % k                          # viz: left
    if left == 0:                         # viz: check
        answer = "YES"
    else:
        answer = "NO"
    print(answer)                         # viz: print


main()
