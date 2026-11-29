import sys


def is_leap(y):
    # Return True if y is a leap year, else False.
    # Divisible by 4, except centuries, except multiples of 400.
    # TODO: your code here
    return False


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    for k in range(1, t + 1):
        y = int(data[k])
        if is_leap(y):
            print("YES")
        else:
            print("NO")


main()
