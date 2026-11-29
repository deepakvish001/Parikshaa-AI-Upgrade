import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    i = 1                                                   # viz: start
    while i <= 10:
        print(str(n) + " x " + str(i) + " = " + str(n * i))  # viz: line
        i = i + 1                                           # viz: stop


main()
