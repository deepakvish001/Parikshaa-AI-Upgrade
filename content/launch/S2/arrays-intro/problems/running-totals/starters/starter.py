import sys


def running_totals(a):
    # Return a new array r where r[i] = a[0] + a[1] + ... + a[i].
    n = len(a)
    r = [0] * n
    # TODO: your code here
    return r


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [0] * n
    for i in range(n):
        a[i] = int(data[1 + i])
    r = running_totals(a)
    sys.stdout.write(" ".join(map(str, r)) + "\n")


main()
