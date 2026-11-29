import sys


def main():
    data = sys.stdin.read().split()
    L, n = int(data[0]), int(data[1])        # viz: read
    count = 0
    total = 0
    for i in range(n):
        x = int(data[2 + i])                 # viz: look
        if total + x > L:
            break                            # viz: stop
        total += x
        count += 1                           # viz: add
    print(count, total)                      # viz: print


main()
