import sys


def main():
    data = sys.stdin.read().split()
    m = int(data[0])                      # viz: read
    if m >= 33:                           # viz: check
        result = "PASS"
    else:
        result = "FAIL"
    print(result)                         # viz: print


main()
