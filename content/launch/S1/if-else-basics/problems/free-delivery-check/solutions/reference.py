import sys


def main():
    data = sys.stdin.read().split()
    x = int(data[0])                      # viz: read
    if x >= 499:                          # viz: check
        label = "FREE"
        total = x
    else:
        label = "FEE 40"
        total = x + 40
    print(label)                          # viz: label
    print(total)                          # viz: total


main()
