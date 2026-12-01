import sys


def main():
    data = sys.stdin.read().split()
    a, p = int(data[0]), int(data[1])     # viz: read
    if a == 1 and p == 1:                 # viz: check
        word = "ALLOWED"                  # viz: allow
    else:
        word = "NOT ALLOWED"
    print(word)                           # viz: print


main()
