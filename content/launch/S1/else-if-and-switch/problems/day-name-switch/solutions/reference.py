import sys


def main():
    data = sys.stdin.read().split()
    d = int(data[0])                # viz: read
    if d == 1:                      # viz: jump
        print("Monday")
    elif d == 2:
        print("Tuesday")
    elif d == 3:
        print("Wednesday")          # viz: print
    elif d == 4:
        print("Thursday")
    elif d == 5:
        print("Friday")
    elif d == 6:
        print("Saturday")
    elif d == 7:
        print("Sunday")
    else:
        print("INVALID")


main()
