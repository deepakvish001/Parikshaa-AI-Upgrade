import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    i = n                       # viz: start
    while i >= 1:
        print(i)                # viz: show
        i = i - 1               # viz: down
    print("LIFTOFF")            # viz: lift


main()
