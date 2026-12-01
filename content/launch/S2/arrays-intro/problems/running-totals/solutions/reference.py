import sys


def running_totals(a):
    # r[i] = a[0] + ... + a[i]. Keep one running total and add one day at a time.
    n = len(a)
    r = [0] * n
    total = 0
    for i in range(n):
        total += a[i]
        r[i] = total  # viz: add
    return r


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]
    r = running_totals(a)
    sys.stdout.write(" ".join(map(str, r)) + "\n")


main()
