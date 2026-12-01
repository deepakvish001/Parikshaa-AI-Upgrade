import sys


# Wrong: treats 0 as "not even", so every 0 is counted as odd.
def count_even(a):
    even = 0
    for i in range(len(a)):
        if a[i] != 0 and a[i] % 2 == 0:
            even += 1
    return even


def count_odd(a):
    odd = 0
    for i in range(len(a)):
        if a[i] % 2 != 0 or a[i] == 0:
            odd += 1
    return odd


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]
    sys.stdout.write(str(count_even(a)) + " " + str(count_odd(a)) + "\n")


main()
