import sys


def double_all(a):
    # a is the caller's list, not a copy: every a[i] = ... changes the caller's box.
    for i in range(len(a)):
        a[i] = a[i] * 2  # viz: double


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]
    double_all(a)
    sys.stdout.write(" ".join(map(str, a)) + "\n")


main()
