import sys


def is_leap(y):
    # Divisible by 4, except centuries, except multiples of 400.
    by4 = y % 4 == 0  # viz: four
    by100 = y % 100 == 0  # viz: hundred
    by400 = y % 400 == 0  # viz: four-hundred
    return (by4 and not by100) or by400


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    for k in range(1, t + 1):
        y = int(data[k])
        if is_leap(y):
            print("YES")  # viz: yes
        else:
            print("NO")  # viz: no


main()
