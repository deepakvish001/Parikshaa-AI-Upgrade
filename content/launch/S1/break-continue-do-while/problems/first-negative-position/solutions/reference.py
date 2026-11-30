import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])                         # viz: read
    pos = -1
    for day in range(1, n + 1):
        x = int(data[day])                   # viz: look
        if x < 0:
            pos = day                        # viz: found
            break
    print(pos)                               # viz: print


main()
