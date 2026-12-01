import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])                                      # viz: read
    pos, neg, zero = 0, 0, 0                              # viz: start
    for i in range(1, n + 1):
        x = int(data[i])                                  # viz: next
        if x > 0:
            pos += 1
        elif x < 0:
            neg += 1
        else:
            zero += 1
    print(pos, neg, zero)                                 # viz: print


main()
