import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])                    # viz: read
    result = 0                          # the new number, built from the right
    place = 1                           # where the next kept digit goes: 1, 10, 100, ...
    while n > 0:
        d = n % 10                      # viz: digit
        if d != 0:
            result = result + d * place
            place = place * 10          # viz: add
        n = n // 10                     # viz: cut
    print(result)                       # viz: print


main()
