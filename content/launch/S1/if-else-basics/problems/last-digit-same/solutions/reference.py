import sys


def main():
    data = sys.stdin.read().split()
    a, b = int(data[0]), int(data[1])     # viz: read
    da = abs(a) % 10                      # viz: da
    db = abs(b) % 10                      # viz: db
    if da == db:                          # viz: check
        answer = "SAME"
    else:
        answer = "DIFFERENT"
    print(answer)                         # viz: print


main()
