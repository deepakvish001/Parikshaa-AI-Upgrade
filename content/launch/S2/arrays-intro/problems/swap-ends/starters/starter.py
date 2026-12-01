import sys


def swap_ends(a):
    # Swap the first and the last value of a, in place. With one value, nothing changes.
    # TODO: your code here
    return


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [0] * n
    for i in range(n):
        a[i] = int(data[1 + i])
    swap_ends(a)
    sys.stdout.write(" ".join(map(str, a)) + "\n")


main()
