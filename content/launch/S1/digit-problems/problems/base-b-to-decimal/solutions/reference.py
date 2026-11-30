import sys


def main():
    data = sys.stdin.read().split()
    b = int(data[0])
    x = int(data[1])
    value = 0
    place = 1                       # viz: start
    while x > 0:
        d = x % 10                  # viz: digit
        value = value + d * place   # viz: add
        place = place * b           # viz: place
        x = x // 10
    print(value)                    # viz: print


main()
