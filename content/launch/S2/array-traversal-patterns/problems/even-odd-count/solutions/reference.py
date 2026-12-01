import sys


def count_even(a):
    # A number is even when it leaves remainder 0 after dividing by 2. This is also true for -4 and for 0.
    even = 0
    for i in range(len(a)):
        if a[i] % 2 == 0:
            even += 1  # viz: even
    return even


def count_odd(a):
    # Odd means "not even": the remainder is not 0. Never test for == 1 (in C++ and Java, -7 % 2 is -1).
    odd = 0
    for i in range(len(a)):
        if a[i] % 2 != 0:
            odd += 1  # viz: odd
    return odd


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]
    sys.stdout.write(str(count_even(a)) + " " + str(count_odd(a)) + "\n")


main()
