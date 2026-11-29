import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    line = ""
    i = 2                       # viz: start
    while i <= n:
        if i > 2:               # a space before every number except the first
            line = line + " "
        line = line + str(i)    # viz: add
        i = i + 2               # viz: next
    print(line)                 # viz: print


main()
