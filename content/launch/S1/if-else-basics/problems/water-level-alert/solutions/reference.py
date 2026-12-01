import sys


def main():
    data = sys.stdin.read().split()
    L, D = int(data[0]), int(data[1])     # viz: read
    if L > D:                             # viz: check
        word = "ALERT"
        gap = L - D                       # viz: alert
    else:
        word = "SAFE"
        gap = D - L
    print(word)                           # viz: word
    print(gap)                            # viz: gap


main()
